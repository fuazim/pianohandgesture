/**
 * Air Piano - Main Application
 * Mode: Chromatic Finger Mapping (12 Notes) + Octave Toggle
 * 
 * NATURAL NOTES (Single Finger):
 * - Left: Pinky=A, Ring=B, Middle=C, Index=D, Thumb=E
 * - Right: Thumb=F, Index=G
 * 
 * SHARP NOTES (Two Adjacent Fingers):
 * - Left: Pinky+Ring=A#, Middle+Index=C#, Index+Thumb=D#
 * - Right: Thumb+Index=F#, Index+Middle=G#
 * 
 * OCTAVE TOGGLE:
 * - Right Pinky = Octave +1 (toggle on raise)
 * - Right Ring = Octave -1 (toggle on raise)
 */

const SINGLE_FINGER_MAP = {
    'Right_Pinky': 'A',
    'Right_Ring': 'B',
    'Right_Middle': 'C',
    'Right_Index': 'D',
    'Right_Thumb': 'E',
    'Left_Thumb': 'F',
    'Left_Index': 'G'
};

const TWO_FINGER_MAP = {
    'Right_Pinky+Right_Ring': 'A#',
    'Right_Index+Right_Middle': 'C#',
    'Right_Index+Right_Thumb': 'D#',
    'Left_Index+Left_Thumb': 'F#',
    'Left_Index+Left_Middle': 'G#'
};

const OCTAVE_UP_FINGER = 'Left_Pinky';   // Right Pinky
const OCTAVE_DOWN_FINGER = 'Left_Ring';  // Right Ring

const CHROMATIC_NOTES = ['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#'];

class AirPianoApp {
    constructor() {
        this.isRunning = false;
        this.elements = {};
        this.selectedCameraId = null;
        this.currentOctave = 4;

        this.activeNotes = new Set();

        // Track previous state for edge detection (toggle)
        this.prevOctaveUpState = false;
        this.prevOctaveDownState = false;
    }

    async init() {
        this.cacheElements();
        this.bindEvents();
        this.renderNoteIndicators();
        await this.loadCameraDevices();
        await this.initializeModules();
        this.hideLoading();
    }

    cacheElements() {
        this.elements = {
            loadingScreen: document.getElementById('loading-screen'),
            app: document.getElementById('app'),
            webcam: document.getElementById('webcam'),
            canvas: document.getElementById('hand-canvas'),
            noteDisplay: document.getElementById('piano-keys'),
            btnStart: document.getElementById('btn-start'),
            btnStop: document.getElementById('btn-stop'),
            currentNote: document.getElementById('current-note'),
            handStatus: document.getElementById('hand-status'),
            volumeSlider: document.getElementById('volume-slider'),
            volumeValue: document.getElementById('volume-value'),
            octaveDisplay: document.getElementById('octave-display'),
            octaveUp: document.getElementById('octave-up'),
            octaveDown: document.getElementById('octave-down'),
            btnHelp: document.getElementById('btn-help'),
            btnSettings: document.getElementById('btn-settings'),
            helpModal: document.getElementById('help-modal'),
            settingsModal: document.getElementById('settings-modal'),
            closeHelp: document.getElementById('close-help'),
            closeSettings: document.getElementById('close-settings'),
            pianoType: document.getElementById('piano-type'),
            showLandmarks: document.getElementById('show-landmarks'),
            showFingertips: document.getElementById('show-fingertips'),
            cameraSelect: document.getElementById('camera-select'),
            audioLoading: document.getElementById('audio-loading')
        };
    }

    bindEvents() {
        this.elements.btnStart.addEventListener('click', () => this.startCamera());
        this.elements.btnStop.addEventListener('click', () => this.stopCamera());

        this.elements.volumeSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            this.elements.volumeValue.textContent = val + '%';
            window.audioEngine.setVolume(val / 100);
        });

        // Manual octave controls
        this.elements.octaveUp.addEventListener('click', () => {
            if (this.currentOctave < 7) {
                this.currentOctave++;
                this.elements.octaveDisplay.textContent = this.currentOctave;
            }
        });
        this.elements.octaveDown.addEventListener('click', () => {
            if (this.currentOctave > 2) {
                this.currentOctave--;
                this.elements.octaveDisplay.textContent = this.currentOctave;
            }
        });

        // Modals
        this.elements.btnHelp.addEventListener('click', () => this.showModal('help'));
        this.elements.btnSettings.addEventListener('click', () => this.showModal('settings'));
        this.elements.closeHelp.addEventListener('click', () => this.hideModal('help'));
        this.elements.closeSettings.addEventListener('click', () => this.hideModal('settings'));

        [this.elements.helpModal, this.elements.settingsModal].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.add('hidden');
            });
        });

        this.elements.showLandmarks?.addEventListener('change', (e) => {
            window.handTracker.showLandmarks = e.target.checked;
        });

        this.elements.showFingertips?.addEventListener('change', (e) => {
            window.handTracker.showFingertips = e.target.checked;
        });

        this.elements.cameraSelect.addEventListener('change', (e) => {
            this.selectedCameraId = e.target.value;
        });

        this.elements.pianoType?.addEventListener('change', (e) => {
            window.audioEngine.setPianoType(e.target.value);
        });
    }

    renderNoteIndicators() {
        const container = this.elements.noteDisplay;
        container.innerHTML = '';
        container.className = 'chromatic-hud-container';

        CHROMATIC_NOTES.forEach(note => {
            const card = document.createElement('div');
            const isSharp = note.includes('#');
            card.className = `chromatic-card ${isSharp ? 'sharp' : 'natural'}`;
            card.id = `note-card-${note.replace('#', 'sharp')}`;

            const noteName = document.createElement('div');
            noteName.className = 'chromatic-note-name';
            noteName.textContent = note;

            card.appendChild(noteName);
            container.appendChild(card);
        });
    }

    async initializeModules() {
        await window.handTracker.init(this.elements.webcam, this.elements.canvas);
        window.handTracker.onResults = (results) => this.handleHandResults(results);
    }

    hideLoading() {
        setTimeout(() => {
            this.elements.loadingScreen.classList.add('hidden');
            this.elements.app.classList.remove('hidden');
        }, 1500);
    }

    async startCamera() {
        try {
            if (this.elements.audioLoading) this.elements.audioLoading.style.display = 'block';
            await window.audioEngine.init();
            if (this.elements.audioLoading) this.elements.audioLoading.style.display = 'none';
            await window.handTracker.start(this.selectedCameraId);
            this.isRunning = true;
            this.elements.btnStart.classList.add('hidden');
            this.elements.btnStop.classList.remove('hidden');
        } catch (err) {
            console.error('Failed to start:', err);
            if (this.elements.audioLoading) this.elements.audioLoading.style.display = 'none';
            alert(err.message || 'Gagal mengakses kamera.');
        }
    }

    async loadCameraDevices() {
        try {
            await navigator.mediaDevices.getUserMedia({ video: true });
            const devices = await navigator.mediaDevices.enumerateDevices();
            const videoDevices = devices.filter(d => d.kind === 'videoinput');
            const select = this.elements.cameraSelect;
            select.innerHTML = '';
            if (videoDevices.length === 0) {
                select.innerHTML = '<option value="">Tidak ada kamera</option>';
                return;
            }
            videoDevices.forEach((device, i) => {
                const option = document.createElement('option');
                option.value = device.deviceId;
                option.textContent = device.label || `Kamera ${i + 1}`;
                select.appendChild(option);
            });
            this.selectedCameraId = videoDevices[0].deviceId;
        } catch (err) {
            console.error('Camera enum error:', err);
        }
    }

    stopCamera() {
        window.handTracker.stop();
        window.audioEngine.releaseAll();
        this.isRunning = false;
        this.elements.btnStart.classList.remove('hidden');
        this.elements.btnStop.classList.add('hidden');
        this.activeNotes.clear();
        this.prevOctaveUpState = false;
        this.prevOctaveDownState = false;
        this.updateNoteVisuals(null);
    }

    handleHandResults(results) {
        if (results.handsDetected > 0) {
            this.elements.handStatus.textContent = `${results.handsDetected} tangan`;
            this.elements.handStatus.className = 'status-text detected';
        } else {
            this.elements.handStatus.textContent = 'Tidak terdeteksi';
            this.elements.handStatus.className = 'status-text not-detected';
        }

        const fingertips = results.fingertips;

        // Build set of extended fingers
        const extendedFingers = new Set();
        fingertips.forEach(tip => {
            if (tip.isExtended) {
                const rawHand = tip.rawHand || (tip.hand === 'left' ? 'Right' : 'Left');
                extendedFingers.add(`${rawHand}_${tip.finger}`);
            }
        });

        // OCTAVE TOGGLE: Detect rising edge (finger just raised)
        const octaveUpNow = extendedFingers.has(OCTAVE_UP_FINGER);
        const octaveDownNow = extendedFingers.has(OCTAVE_DOWN_FINGER);

        // Rising edge = was false, now true
        if (octaveUpNow && !this.prevOctaveUpState) {
            if (this.currentOctave < 7) {
                this.currentOctave++;
            }
        }
        if (octaveDownNow && !this.prevOctaveDownState) {
            if (this.currentOctave > 2) {
                this.currentOctave--;
            }
        }

        this.prevOctaveUpState = octaveUpNow;
        this.prevOctaveDownState = octaveDownNow;
        this.elements.octaveDisplay.textContent = this.currentOctave;

        // Remove octave modifiers from note detection
        const noteFingers = new Set(extendedFingers);
        noteFingers.delete(OCTAVE_UP_FINGER);
        noteFingers.delete(OCTAVE_DOWN_FINGER);

        // Detect note
        const detectedNote = this.detectNote(noteFingers);

        if (detectedNote) {
            const fullNote = `${detectedNote}${this.currentOctave}`;

            if (!this.activeNotes.has(fullNote)) {
                this.activeNotes.forEach(note => {
                    window.audioEngine.releaseNote(note);
                });
                this.activeNotes.clear();

                window.audioEngine.playNote(fullNote);
                this.activeNotes.add(fullNote);
                this.elements.currentNote.textContent = `${detectedNote}${this.currentOctave}`;
            }

            this.updateNoteVisuals(detectedNote);
        } else {
            if (this.activeNotes.size > 0) {
                this.activeNotes.forEach(note => {
                    window.audioEngine.releaseNote(note);
                });
                this.activeNotes.clear();
            }
            this.updateNoteVisuals(null);
        }
    }

    detectNote(extendedFingers) {
        // Check two-finger combos first
        for (const [combo, note] of Object.entries(TWO_FINGER_MAP)) {
            const fingers = combo.split('+');
            const hand = fingers[0].split('_')[0];
            const handFingers = [...extendedFingers].filter(f => f.startsWith(hand));

            if (handFingers.length === 2) {
                const sorted = handFingers.sort().join('+');
                if (sorted === combo) {
                    return note;
                }
            }
        }

        // Check single fingers
        const leftHand = [...extendedFingers].filter(f => f.startsWith('Right'));
        const rightHand = [...extendedFingers].filter(f => f.startsWith('Left'));

        if (leftHand.length === 1) {
            const note = SINGLE_FINGER_MAP[leftHand[0]];
            if (note) return note;
        }

        if (rightHand.length === 1) {
            const note = SINGLE_FINGER_MAP[rightHand[0]];
            if (note) return note;
        }

        return null;
    }

    updateNoteVisuals(activeNote) {
        CHROMATIC_NOTES.forEach(note => {
            const cardId = `note-card-${note.replace('#', 'sharp')}`;
            const card = document.getElementById(cardId);
            if (card) {
                if (note === activeNote) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            }
        });

        if (!activeNote) {
            this.elements.currentNote.textContent = '-';
        }
    }

    showModal(type) {
        const modal = type === 'help' ? this.elements.helpModal : this.elements.settingsModal;
        modal.classList.remove('hidden');
    }

    hideModal(type) {
        const modal = type === 'help' ? this.elements.helpModal : this.elements.settingsModal;
        modal.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new AirPianoApp();
    app.init();
});
