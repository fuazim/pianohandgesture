/**
 * Piano Keys Configuration
 * Defines piano key layout and note mappings
 */

// Piano key definitions - One octave of keys
const PIANO_KEYS = [
    { note: 'C', type: 'white', position: 0 },
    { note: 'C#', type: 'black', position: 0.65 }, // Adjusted for visual balance
    { note: 'D', type: 'white', position: 1 },
    { note: 'D#', type: 'black', position: 1.65 },
    { note: 'E', type: 'white', position: 2 },
    { note: 'F', type: 'white', position: 3 },
    { note: 'F#', type: 'black', position: 3.65 },
    { note: 'G', type: 'white', position: 4 },
    { note: 'G#', type: 'black', position: 4.65 },
    { note: 'A', type: 'white', position: 5 },
    { note: 'A#', type: 'black', position: 5.65 },
    { note: 'B', type: 'white', position: 6 }
];

// Number of white keys to display
const WHITE_KEYS_COUNT = 14;

// Generate full keyboard layout
function generateKeyboard(startOctave = 3) {
    const keys = [];
    const whiteKeyWidth = 100 / WHITE_KEYS_COUNT; // percentage

    // Width of black key relative to white key (usually about 60-70%)
    // But in percentage of total width
    const blackKeyWidth = whiteKeyWidth * 0.75;

    let whiteKeyIndex = 0;

    for (let octave = startOctave; octave < startOctave + 2; octave++) {
        // First pass: Generate white keys to establish positioning
        PIANO_KEYS.forEach(key => {
            if (key.type === 'white') {
                const fullNote = `${key.note}${octave}`;
                keys.push({
                    note: key.note,
                    octave: octave,
                    fullNote: fullNote,
                    type: 'white',
                    left: whiteKeyIndex * whiteKeyWidth,
                    width: whiteKeyWidth,
                    index: keys.length
                });
                whiteKeyIndex++;
            }
        });
    }

    // Reset index for black keys positioning
    whiteKeyIndex = 0;
    for (let octave = startOctave; octave < startOctave + 2; octave++) {
        PIANO_KEYS.forEach(key => {
            if (key.type === 'white') {
                whiteKeyIndex++;
            } else {
                // Black key
                // Calculate position based on the previous white key index
                // note position 0.5 means between key 0 and 1
                const basePosition = Math.floor(key.position);

                // Adjust for global white key index in previous octaves
                const globalWhiteIndex = (whiteKeyIndex - (Math.floor(key.position) + 1)) + basePosition;

                // Fine tune position: 
                // C# is closer to C
                // D# is closer to E
                // F# is closer to F
                // G# is middle
                // A# is closer to B

                let offset = 0;
                if (key.note === 'C#') offset = -0.15;
                if (key.note === 'D#') offset = 0.15;
                if (key.note === 'F#') offset = -0.15;
                if (key.note === 'G#') offset = 0;
                if (key.note === 'A#') offset = 0.15;

                const left = ((globalWhiteIndex + 0.5) * whiteKeyWidth) + (offset * whiteKeyWidth);
                const fullNote = `${key.note}${octave}`;

                keys.push({
                    note: key.note,
                    octave: octave,
                    fullNote: fullNote,
                    type: 'black',
                    left: left + (whiteKeyWidth * 0.1), // Nudge slightly right center
                    width: blackKeyWidth,
                    index: keys.length
                });
            }
        });
    }

    return keys;
}

// Export
window.PIANO_KEYS = PIANO_KEYS;
window.WHITE_KEYS_COUNT = WHITE_KEYS_COUNT;
window.generateKeyboard = generateKeyboard;
