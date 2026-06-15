/**
 * Audio Engine for Air Piano
 * Uses real piano samples for authentic sound (Salamander Grand Piano)
 */

class AudioEngine {
    constructor() {
        this.isInitialized = false;
        this.volume = 0.8;
        this.sampler = null;
        this.reverb = null;
        this.activeNotes = new Set();
        this.loadingPromise = null;
    }

    async init() {
        if (this.isInitialized) return;
        if (this.loadingPromise) return this.loadingPromise;

        this.loadingPromise = new Promise(async (resolve, reject) => {
            try {
                await Tone.start();
                console.log('Audio context started');

                // Add some reverb for realistic hall sound
                this.reverb = new Tone.Reverb({
                    decay: 2.5,
                    wet: 0.3
                }).toDestination();

                await this.reverb.generate();

                // Load high-quality Salamander Grand Piano samples
                this.sampler = new Tone.Sampler({
                    urls: {
                        "A0": "A0.mp3",
                        "C1": "C1.mp3",
                        "D#1": "Ds1.mp3",
                        "F#1": "Fs1.mp3",
                        "A1": "A1.mp3",
                        "C2": "C2.mp3",
                        "D#2": "Ds2.mp3",
                        "F#2": "Fs2.mp3",
                        "A2": "A2.mp3",
                        "C3": "C3.mp3",
                        "D#3": "Ds3.mp3",
                        "F#3": "Fs3.mp3",
                        "A3": "A3.mp3",
                        "C4": "C4.mp3",
                        "D#4": "Ds4.mp3",
                        "F#4": "Fs4.mp3",
                        "A4": "A4.mp3",
                        "C5": "C5.mp3",
                        "D#5": "Ds5.mp3",
                        "F#5": "Fs5.mp3",
                        "A5": "A5.mp3",
                        "C6": "C6.mp3",
                        "D#6": "Ds6.mp3",
                        "F#6": "Fs6.mp3",
                        "A6": "A6.mp3",
                        "C7": "C7.mp3",
                        "D#7": "Ds7.mp3",
                        "F#7": "Fs7.mp3",
                        "A7": "A7.mp3",
                        "C8": "C8.mp3"
                    },
                    release: 1,
                    baseUrl: "https://tonejs.github.io/audio/salamander/",
                    onload: () => {
                        console.log('Piano samples loaded!');
                        this.isInitialized = true;
                        resolve();
                    },
                    onerror: (err) => {
                        console.warn('Failed to load samples, falling back to synth', err);
                        this.createFallbackSynth();
                        this.isInitialized = true;
                        resolve();
                    }
                }).connect(this.reverb);

                // Fallback immediately just in case, but prefer samples
                // The sampler needs time to load, so UI might need a loading state

            } catch (error) {
                console.error('Audio init failed:', error);
                this.createFallbackSynth();
                this.isInitialized = true;
                resolve();
            }
        });

        return this.loadingPromise;
    }

    createFallbackSynth() {
        // Fallback using FM synthesis if samples fail (offline etc)
        this.sampler = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "triangle" },
            envelope: {
                attack: 0.005,
                decay: 0.5,
                sustain: 0.3,
                release: 1.0
            }
        }).toDestination();
    }

    /**
     * Play a note
     * @param {string} note - Note to play (e.g., 'C4', 'F#5')
     * @param {number} velocity - Note velocity (0-1)
     */
    playNote(note, velocity = 0.8) {
        if (!this.sampler) return;

        // Ensure not duplicating
        if (!this.activeNotes.has(note)) {
            this.activeNotes.add(note);
            const vol = velocity * this.volume;
            this.sampler.triggerAttack(note, Tone.now(), vol);
        }
    }

    /**
     * Play a chord (multiple notes)
     * @param {string[]} notes - Array of notes to play
     */
    playChord(notes, velocity = 0.8) {
        if (!this.sampler) return;
        const vol = velocity * this.volume;
        this.sampler.triggerAttack(notes, Tone.now(), vol);
        notes.forEach(n => this.activeNotes.add(n));
    }

    /**
     * Release a note
     * @param {string} note - Note to release
     */
    releaseNote(note) {
        if (!this.sampler) return;
        if (this.activeNotes.has(note)) {
            this.activeNotes.delete(note);
            this.sampler.triggerRelease(note, Tone.now());
        }
    }

    /**
     * Release a chord
     * @param {string[]} notes - Array of notes to release
     */
    releaseChord(notes) {
        if (!this.sampler) return;
        this.sampler.triggerRelease(notes, Tone.now());
        notes.forEach(n => this.activeNotes.delete(n));
    }

    /**
     * Release all notes
     */
    releaseAll() {
        if (this.sampler) {
            this.sampler.releaseAll();
            this.activeNotes.clear();
        }
    }

    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, value));
    }

    // Piano type is now handled by loading different samples or changing reverb
    // keeping method for compatibility but simplified
    setPianoType(type) {
        if (this.reverb) {
            // Different reverb for different "piano types" feel
            if (type === 'grand') this.reverb.wet.value = 0.3;
            else if (type === 'electric') this.reverb.wet.value = 0.1;
            else this.reverb.wet.value = 0.5;
        }
    }
}

window.audioEngine = new AudioEngine();
