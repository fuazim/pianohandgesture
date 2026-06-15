/**
 * Guitar Chords Configuration - COMPLETE DATABASE
 * Contains all common guitar chords with accurate notes
 */

const CHORDS = {
    // ============ MAJOR CHORDS ============
    C: {
        name: 'C',
        type: 'major',
        notes: ['C3', 'E3', 'G3', 'C4', 'E4'],
        fingersRequired: 3,
        color: '#8B5CF6'
    },
    D: {
        name: 'D',
        type: 'major',
        notes: ['D3', 'A3', 'D4', 'F#4'],
        fingersRequired: 3,
        color: '#F59E0B'
    },
    E: {
        name: 'E',
        type: 'major',
        notes: ['E2', 'B2', 'E3', 'G#3', 'B3', 'E4'],
        fingersRequired: 3,
        color: '#10B981'
    },
    F: {
        name: 'F',
        type: 'major',
        notes: ['F2', 'C3', 'F3', 'A3', 'C4', 'F4'],
        fingersRequired: 4,
        color: '#14B8A6'
    },
    G: {
        name: 'G',
        type: 'major',
        notes: ['G2', 'B2', 'D3', 'G3', 'B3', 'G4'],
        fingersRequired: 4,
        color: '#3B82F6'
    },
    A: {
        name: 'A',
        type: 'major',
        notes: ['A2', 'E3', 'A3', 'C#4', 'E4'],
        fingersRequired: 3,
        color: '#F97316'
    },
    B: {
        name: 'B',
        type: 'major',
        notes: ['B2', 'F#3', 'B3', 'D#4', 'F#4'],
        fingersRequired: 4,
        color: '#EF4444'
    },

    // ============ MINOR CHORDS ============
    Am: {
        name: 'Am',
        type: 'minor',
        notes: ['A2', 'E3', 'A3', 'C4', 'E4'],
        fingersRequired: 2,
        color: '#EC4899'
    },
    Bm: {
        name: 'Bm',
        type: 'minor',
        notes: ['B2', 'F#3', 'B3', 'D4', 'F#4'],
        fingersRequired: 4,
        color: '#DC2626'
    },
    Cm: {
        name: 'Cm',
        type: 'minor',
        notes: ['C3', 'G3', 'C4', 'Eb4', 'G4'],
        fingersRequired: 4,
        color: '#9333EA'
    },
    Dm: {
        name: 'Dm',
        type: 'minor',
        notes: ['D3', 'A3', 'D4', 'F4'],
        fingersRequired: 3,
        color: '#6366F1'
    },
    Em: {
        name: 'Em',
        type: 'minor',
        notes: ['E2', 'B2', 'E3', 'G3', 'B3', 'E4'],
        fingersRequired: 2,
        color: '#EF4444'
    },
    Fm: {
        name: 'Fm',
        type: 'minor',
        notes: ['F2', 'C3', 'F3', 'Ab3', 'C4', 'F4'],
        fingersRequired: 4,
        color: '#0D9488'
    },
    Gm: {
        name: 'Gm',
        type: 'minor',
        notes: ['G2', 'Bb2', 'D3', 'G3', 'Bb3', 'G4'],
        fingersRequired: 4,
        color: '#2563EB'
    },

    // ============ 7TH CHORDS ============
    C7: {
        name: 'C7',
        type: 'seventh',
        notes: ['C3', 'E3', 'Bb3', 'C4', 'E4'],
        fingersRequired: 4,
        color: '#7C3AED'
    },
    D7: {
        name: 'D7',
        type: 'seventh',
        notes: ['D3', 'A3', 'C4', 'F#4'],
        fingersRequired: 3,
        color: '#D97706'
    },
    E7: {
        name: 'E7',
        type: 'seventh',
        notes: ['E2', 'B2', 'D3', 'G#3', 'B3', 'E4'],
        fingersRequired: 2,
        color: '#059669'
    },
    G7: {
        name: 'G7',
        type: 'seventh',
        notes: ['G2', 'B2', 'D3', 'F3', 'B3', 'G4'],
        fingersRequired: 3,
        color: '#1D4ED8'
    },
    A7: {
        name: 'A7',
        type: 'seventh',
        notes: ['A2', 'E3', 'G3', 'C#4', 'E4'],
        fingersRequired: 2,
        color: '#EA580C'
    },
    B7: {
        name: 'B7',
        type: 'seventh',
        notes: ['B2', 'D#3', 'A3', 'B3', 'F#4'],
        fingersRequired: 4,
        color: '#B91C1C'
    },

    // ============ MINOR 7TH CHORDS ============
    Am7: {
        name: 'Am7',
        type: 'minor7',
        notes: ['A2', 'E3', 'G3', 'C4', 'E4'],
        fingersRequired: 2,
        color: '#BE185D'
    },
    Dm7: {
        name: 'Dm7',
        type: 'minor7',
        notes: ['D3', 'A3', 'C4', 'F4'],
        fingersRequired: 2,
        color: '#4F46E5'
    },
    Em7: {
        name: 'Em7',
        type: 'minor7',
        notes: ['E2', 'B2', 'D3', 'G3', 'B3', 'E4'],
        fingersRequired: 1,
        color: '#DC2626'
    },

    // ============ MAJOR 7TH CHORDS ============
    Cmaj7: {
        name: 'Cmaj7',
        type: 'major7',
        notes: ['C3', 'E3', 'G3', 'B3', 'E4'],
        fingersRequired: 3,
        color: '#6D28D9'
    },
    Dmaj7: {
        name: 'Dmaj7',
        type: 'major7',
        notes: ['D3', 'A3', 'C#4', 'F#4'],
        fingersRequired: 3,
        color: '#B45309'
    },
    Fmaj7: {
        name: 'Fmaj7',
        type: 'major7',
        notes: ['F2', 'A2', 'C3', 'E3'],
        fingersRequired: 3,
        color: '#0F766E'
    },
    Gmaj7: {
        name: 'Gmaj7',
        type: 'major7',
        notes: ['G2', 'B2', 'D3', 'F#3', 'B3', 'G4'],
        fingersRequired: 3,
        color: '#1E40AF'
    },

    // ============ SUSPENDED CHORDS ============
    Dsus2: {
        name: 'Dsus2',
        type: 'suspended',
        notes: ['D3', 'A3', 'D4', 'E4'],
        fingersRequired: 2,
        color: '#CA8A04'
    },
    Dsus4: {
        name: 'Dsus4',
        type: 'suspended',
        notes: ['D3', 'A3', 'D4', 'G4'],
        fingersRequired: 3,
        color: '#A16207'
    },
    Asus2: {
        name: 'Asus2',
        type: 'suspended',
        notes: ['A2', 'E3', 'A3', 'B3', 'E4'],
        fingersRequired: 2,
        color: '#C2410C'
    },
    Asus4: {
        name: 'Asus4',
        type: 'suspended',
        notes: ['A2', 'E3', 'A3', 'D4', 'E4'],
        fingersRequired: 3,
        color: '#9A3412'
    },
    Esus4: {
        name: 'Esus4',
        type: 'suspended',
        notes: ['E2', 'B2', 'E3', 'A3', 'B3', 'E4'],
        fingersRequired: 2,
        color: '#047857'
    },

    // ============ ADD CHORDS ============
    Cadd9: {
        name: 'Cadd9',
        type: 'add',
        notes: ['C3', 'E3', 'G3', 'D4', 'E4'],
        fingersRequired: 3,
        color: '#5B21B6'
    },
    Gadd9: {
        name: 'Gadd9',
        type: 'add',
        notes: ['G2', 'B2', 'D3', 'A3', 'B3', 'G4'],
        fingersRequired: 4,
        color: '#1E3A8A'
    }
};

// Chord categories for UI organization
const CHORD_CATEGORIES = {
    'Major': ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    'Minor': ['Am', 'Bm', 'Cm', 'Dm', 'Em', 'Fm', 'Gm'],
    '7th': ['C7', 'D7', 'E7', 'G7', 'A7', 'B7'],
    'Minor 7th': ['Am7', 'Dm7', 'Em7'],
    'Major 7th': ['Cmaj7', 'Dmaj7', 'Fmaj7', 'Gmaj7'],
    'Sus/Add': ['Dsus2', 'Dsus4', 'Asus2', 'Asus4', 'Esus4', 'Cadd9', 'Gadd9']
};

// Default chord order for main display (most common chords)
const CHORD_ORDER = ['C', 'D', 'E', 'F', 'G', 'A', 'Am', 'Dm', 'Em'];

// Extended chord order including all chords
const CHORD_ORDER_EXTENDED = [
    'C', 'D', 'E', 'F', 'G', 'A', 'B',
    'Am', 'Bm', 'Cm', 'Dm', 'Em', 'Fm', 'Gm',
    'C7', 'D7', 'E7', 'G7', 'A7', 'B7',
    'Am7', 'Dm7', 'Em7',
    'Cmaj7', 'Dmaj7', 'Fmaj7', 'Gmaj7',
    'Dsus2', 'Dsus4', 'Asus2', 'Asus4', 'Esus4',
    'Cadd9', 'Gadd9'
];

// Gesture to chord mapping based on finger count
// More intuitive mapping for hand gestures
const GESTURE_CHORD_MAP = {
    0: 'Em',   // Fist - easiest minor chord
    1: 'Am',   // 1 finger (index)
    2: 'Dm',   // 2 fingers (peace sign)
    3: 'C',    // 3 fingers
    4: 'G',    // 4 fingers
    5: 'D'     // All fingers open (spread hand)
};

// Alternative chord mappings (can be toggled for variety)
const GESTURE_CHORD_MAP_ALT = {
    0: 'Am7',
    1: 'Em7',
    2: 'Dm7',
    3: 'Cmaj7',
    4: 'Gmaj7',
    5: 'Fmaj7'
};

// Another set - 7th chords
const GESTURE_CHORD_MAP_7TH = {
    0: 'E7',
    1: 'A7',
    2: 'D7',
    3: 'G7',
    4: 'C7',
    5: 'B7'
};

/**
 * Get chord by finger count
 * @param {number} fingerCount - Number of fingers raised (0-5)
 * @param {string} mapType - 'default', 'alt', or '7th'
 * @returns {object} Chord object
 */
function getChordByFingerCount(fingerCount, mapType = 'default') {
    let map;
    switch (mapType) {
        case 'alt':
            map = GESTURE_CHORD_MAP_ALT;
            break;
        case '7th':
            map = GESTURE_CHORD_MAP_7TH;
            break;
        default:
            map = GESTURE_CHORD_MAP;
    }
    const chordName = map[Math.min(Math.max(fingerCount, 0), 5)];
    return CHORDS[chordName];
}

/**
 * Get all available chords
 * @returns {object} All chord definitions
 */
function getAllChords() {
    return CHORDS;
}

/**
 * Get chord by name
 * @param {string} name - Chord name (e.g., 'Am', 'G', 'Cmaj7')
 * @returns {object|null} Chord object or null
 */
function getChordByName(name) {
    return CHORDS[name] || null;
}

/**
 * Get chords by category
 * @param {string} category - Category name
 * @returns {array} Array of chord names
 */
function getChordsByCategory(category) {
    return CHORD_CATEGORIES[category] || [];
}

// Export for use in other modules
window.CHORDS = CHORDS;
window.CHORD_ORDER = CHORD_ORDER;
window.CHORD_ORDER_EXTENDED = CHORD_ORDER_EXTENDED;
window.CHORD_CATEGORIES = CHORD_CATEGORIES;
window.GESTURE_CHORD_MAP = GESTURE_CHORD_MAP;
window.getChordByFingerCount = getChordByFingerCount;
window.getAllChords = getAllChords;
window.getChordByName = getChordByName;
window.getChordsByCategory = getChordsByCategory;
