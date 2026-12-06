// ================================================================
//  FUNCTION-LEARNING STIMULI  —  KIDS VERSION
//  Adapted from CFL1/star_farm/config/functions.js so both studies share
//  the same input/output grid and formulas, but baseball_duck trims
//  training to 3 upward sweeps (18 trials) instead of star_farm's 4 (24
//  trials) -- one fewer training block, so index.html's block-break
//  checkpoints only fire after trial 6 (before block 2) and trial 12
//  (before block 3, now the LAST block).
//  Reinterpreted for baseball_duck as:
//    input  = function 1: % distance of the ball from the slingshot fork
//             along the gray bar (0 = in the fork, 100 = far left end);
//             function 2: the ball's DIAMETER (0 -> 48px = the art's ball,
//             100 -> 252px = 5.25x); function 3: the cannon's angle (0deg = up, 90 = flat,
//             180 = down), angle = 1.8 x -- see fn3Angle in index.html.
//    output = % distance from the LEFT end tick of the white track to
//             where the ball lands / where the duck's red glove dot should be.
//  Testing is run in 3 blocks: x < 25 (left extrapolation), 25-75
//  (interpolation), x > 75 (right extrapolation).
//  Predictor range ~1-100.  Training region [25, 75].
//  Training points (6): [25, 35, 45, 55, 65, 75]
//  Presentation: 3 ascending passes (low->high) = 18 training trials per function.
//  Testing (9): block order and within-block order randomized per participant.
//  Outputs computed from exact inputs, rounded to 2 dp.
// ================================================================

const FUNCTIONS = {

    1: {
        name: "positive_linear",
        label: "Positive Linear",
        formula: "y = 0.8x + 10",
        training: {  // 6 pts x 3 upward sweeps
            inputs:  [25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00],
            outputs: [30.00, 38.00, 46.00, 54.00, 62.00, 70.00,
                30.00, 38.00, 46.00, 54.00, 62.00, 70.00,
                30.00, 38.00, 46.00, 54.00, 62.00, 70.00]
        },
        testing: {  // 9 pts; randomize order per participant
            inputs:  [5.00, 13.00, 21.00, 30.00, 50.00, 70.00, 79.00, 87.00, 95.00],
            outputs: [14.00, 20.40, 26.80, 34.00, 50.00, 66.00, 73.20, 79.60, 86.00]
        }
    },

    2: {
        name: "negative_linear",
        label: "Negative Linear",
        formula: "y = -0.8x + 90",
        training: {  // 6 pts x 3 upward sweeps
            inputs:  [25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00],
            outputs: [70.00, 62.00, 54.00, 46.00, 38.00, 30.00,
                70.00, 62.00, 54.00, 46.00, 38.00, 30.00,
                70.00, 62.00, 54.00, 46.00, 38.00, 30.00]
        },
        testing: {  // 9 pts; randomize order per participant
            inputs:  [5.00, 13.00, 21.00, 30.00, 50.00, 70.00, 79.00, 87.00, 95.00],
            outputs: [86.00, 79.60, 73.20, 66.00, 50.00, 34.00, 26.80, 20.40, 14.00]
        }
    },

    3: {
        name: "inverted_v",
        label: "Inverted V",
        // Was y = -0.044(x-50)^2 + 95 (quadratic). Replaced by an inverted V
        // peaking at the track's right end; max(0, ...) keeps x = 5 / 95 on
        // the track's left end tick instead of off the track.
        formula: "y = max(0, 100 - 2.25|x-50|)",
        training: {  // 6 pts x 3 upward sweeps
            inputs:  [25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00],
            outputs: [43.75, 66.25, 88.75, 88.75, 66.25, 43.75,
                43.75, 66.25, 88.75, 88.75, 66.25, 43.75,
                43.75, 66.25, 88.75, 88.75, 66.25, 43.75]
        },
        testing: {  // 9 pts; randomize order per participant
            inputs:  [5.00, 13.00, 21.00, 30.00, 50.00, 70.00, 79.00, 87.00, 95.00],
            outputs: [0.00, 16.75, 34.75, 55.00, 100.00, 55.00, 34.75, 16.75, 0.00]
        }
    },

    4: {
        name: "exponential_growth",
        label: "Exponential Growth",
        formula: "y = 1.046^x + 10",
        training: {  // 6 pts x 3 upward sweeps
            inputs:  [25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00,
                25.00, 35.00, 45.00, 55.00, 65.00, 75.00],
            outputs: [13.08, 14.83, 17.57, 21.86, 28.60, 39.17,
                13.08, 14.83, 17.57, 21.86, 28.60, 39.17,
                13.08, 14.83, 17.57, 21.86, 28.60, 39.17]
        },
        testing: {  // 9 pts; randomize order per participant
            inputs:  [5.00, 13.00, 21.00, 30.00, 50.00, 70.00, 79.00, 87.00, 95.00],
            outputs: [11.25, 11.79, 12.57, 13.85, 19.48, 33.29, 44.91, 60.03, 81.70]
        }
    }

};
