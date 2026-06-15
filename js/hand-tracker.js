/**
 * Hand Tracker for Air Piano
 * OPTIMIZED + IMPROVED THUMB DETECTION
 */

class HandTracker {
    constructor() {
        this.hands = null;
        this.isRunning = false;
        this.onResults = null;
        this.showLandmarks = true;
        this.showFingertips = true;

        this.FINGERTIP_INDICES = [4, 8, 12, 16, 20];
        this.FINGER_NAMES = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];

        // Debounce
        this.fingerStates = {};
        this.DEBOUNCE_FRAMES = 3; // Increased for stability
    }

    async init(videoElement, canvasElement) {
        this.video = videoElement;
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d');

        this.hands = new Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        this.hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 0,
            minDetectionConfidence: 0.7,
            minTrackingConfidence: 0.6
        });

        this.hands.onResults((results) => this.processResults(results));
    }

    async start(deviceId = null) {
        if (this.isRunning) return;

        try {
            const videoConstraints = {
                width: { ideal: 640 },
                height: { ideal: 480 }
            };

            if (deviceId) {
                videoConstraints.deviceId = { exact: deviceId };
            } else {
                videoConstraints.facingMode = 'user';
            }

            const stream = await navigator.mediaDevices.getUserMedia({
                video: videoConstraints
            });

            if (this.video.srcObject) {
                this.video.srcObject.getTracks().forEach(track => track.stop());
            }

            this.video.srcObject = stream;
            await this.video.play();

            this.isRunning = true;
            this.processLoop();

        } catch (error) {
            throw new Error('Gagal mengakses kamera: ' + error.message);
        }
    }

    async processLoop() {
        if (!this.isRunning) return;

        if (this.video.readyState >= 2) {
            await this.hands.send({ image: this.video });
        }

        if (this.isRunning) {
            requestAnimationFrame(() => this.processLoop());
        }
    }

    stop() {
        this.isRunning = false;
        if (this.video.srcObject) {
            this.video.srcObject.getTracks().forEach(track => track.stop());
            this.video.srcObject = null;
        }
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
        this.fingerStates = {};
    }

    processResults(results) {
        if (!this.video.videoWidth) return;

        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        this.ctx.drawImage(this.video, 0, 0);

        const allFingertips = [];

        if (results.multiHandLandmarks && results.multiHandedness) {
            for (let i = 0; i < results.multiHandLandmarks.length; i++) {
                const landmarks = results.multiHandLandmarks[i];
                const handedness = results.multiHandedness[i].label;

                if (this.showLandmarks) {
                    this.drawHand(landmarks, handedness);
                }

                const fingertips = this.getFingertips(landmarks, handedness);
                allFingertips.push(...fingertips);

                if (this.showFingertips) {
                    this.drawFingertips(fingertips);
                }
            }
        }

        if (this.onResults) {
            this.onResults({
                handsDetected: results.multiHandLandmarks ? results.multiHandLandmarks.length : 0,
                fingertips: allFingertips
            });
        }
    }

    getFingertips(landmarks, handedness) {
        const fingertips = [];
        const wrist = landmarks[0];
        const indexMcp = landmarks[5];
        const pinkyMcp = landmarks[17];

        // Calculate palm center for reference
        const palmCenter = {
            x: (wrist.x + indexMcp.x + pinkyMcp.x) / 3,
            y: (wrist.y + indexMcp.y + pinkyMcp.y) / 3
        };

        // Hand scale for normalization
        const handScale = Math.hypot(wrist.x - indexMcp.x, wrist.y - indexMcp.y);

        this.FINGERTIP_INDICES.forEach((tipIndex, i) => {
            const tip = landmarks[tipIndex];
            const pip = landmarks[tipIndex - 2];
            const mcp = landmarks[tipIndex - 3];

            let isExtendedRaw = false;

            if (i === 0) {
                // THUMB - STRICTER DETECTION
                const thumbTip = landmarks[4];
                const thumbIp = landmarks[3];
                const thumbMcp = landmarks[2];
                const thumbCmc = landmarks[1];

                // Method 1: Thumb tip must be far from index MCP
                const distToIndex = Math.hypot(thumbTip.x - indexMcp.x, thumbTip.y - indexMcp.y);

                // Method 2: Thumb must be clearly extended (tip further than IP from palm)
                const tipToPalm = Math.hypot(thumbTip.x - palmCenter.x, thumbTip.y - palmCenter.y);
                const ipToPalm = Math.hypot(thumbIp.x - palmCenter.x, thumbIp.y - palmCenter.y);

                // Method 3: Thumb tip must be "outside" the palm horizontally
                // For right hand (MediaPipe Right = your left): thumb should be to the left of palm
                // For left hand (MediaPipe Left = your right): thumb should be to the right of palm
                const thumbOutward = handedness === 'Right'
                    ? (thumbTip.x < thumbMcp.x - 0.03) // Left of MCP
                    : (thumbTip.x > thumbMcp.x + 0.03); // Right of MCP

                // Require multiple conditions
                const cond1 = distToIndex > handScale * 0.5; // Far from index
                const cond2 = tipToPalm > ipToPalm * 1.1;    // Tip further than IP
                const cond3 = thumbOutward;                   // Pointing outward

                isExtendedRaw = cond1 && cond2 && cond3;

            } else {
                // FINGERS - tip must be clearly above pip
                const threshold = 0.04; // Increased threshold
                isExtendedRaw = tip.y < pip.y - threshold;
            }

            // Debounce
            const key = `${handedness}_${this.FINGER_NAMES[i]}`;
            const isExtended = this.debounce(key, isExtendedRaw);

            fingertips.push({
                finger: this.FINGER_NAMES[i],
                hand: handedness === 'Right' ? 'left' : 'right',
                rawHand: handedness,
                x: tip.x,
                y: tip.y,
                z: tip.z,
                isExtended: isExtended,
                screenX: (1 - tip.x) * this.canvas.width,
                screenY: tip.y * this.canvas.height
            });
        });

        return fingertips;
    }

    debounce(key, value) {
        if (!this.fingerStates[key]) {
            this.fingerStates[key] = { value: false, count: 0 };
        }

        const state = this.fingerStates[key];

        if (value === state.value) {
            state.count = 0;
            return state.value;
        }

        state.count++;
        if (state.count >= this.DEBOUNCE_FRAMES) {
            state.value = value;
            state.count = 0;
        }

        return state.value;
    }

    drawHand(landmarks, handedness) {
        const color = handedness === 'Right' ? '#8B5CF6' : '#EC4899';

        const connections = [
            [0, 1], [1, 2], [2, 3], [3, 4],
            [0, 5], [5, 6], [6, 7], [7, 8],
            [5, 9], [9, 10], [10, 11], [11, 12],
            [9, 13], [13, 14], [14, 15], [15, 16],
            [13, 17], [17, 18], [18, 19], [19, 20],
            [0, 17]
        ];

        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;

        connections.forEach(([a, b]) => {
            const p1 = landmarks[a], p2 = landmarks[b];
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x * this.canvas.width, p1.y * this.canvas.height);
            this.ctx.lineTo(p2.x * this.canvas.width, p2.y * this.canvas.height);
            this.ctx.stroke();
        });
    }

    drawFingertips(fingertips) {
        fingertips.forEach(tip => {
            const x = tip.x * this.canvas.width;
            const y = tip.y * this.canvas.height;

            this.ctx.beginPath();
            this.ctx.arc(x, y, tip.isExtended ? 12 : 6, 0, Math.PI * 2);
            this.ctx.fillStyle = tip.isExtended ? 'rgba(16, 185, 129, 0.9)' : 'rgba(255, 255, 255, 0.3)';
            this.ctx.fill();

            if (tip.isExtended) {
                this.ctx.strokeStyle = '#fff';
                this.ctx.lineWidth = 2;
                this.ctx.stroke();
            }
        });
    }
}

window.handTracker = new HandTracker();
