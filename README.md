# Baseball Duck — Children's Function Learning Study (CFL2)

Browser-based experiment hosted on GitHub Pages, sibling to `CFL1/star_farm`.
Runs on iPad (touch), desktop (mouse), or any modern browser. Unlike
star_farm (portrait, seed/vine theme), this study is **landscape** and uses
a baseball theme: a duck predicts where a ball, launched from a slingshot,
will land.

Data is uploaded to OSF via jsPsych DataPipe at the end of the session, and
the ending page has an experimenter-tapped "Save data file" button for a
local CSV copy (see "Data saving" below).

## Study Flow

The same flow runs for functions 1, 2 and 3; only the art and the
ball/launcher mechanics differ (N = function number). There's no narration
during the task — only the button-click sounds.

```
Intro        main.jpeg + background2 music, next
Intro video  CFL2_fnN_intro.mp4, moves on 3 s after it ends
Training     3 blocks x 6 trials (ascending sweeps, config/functions.js)
  Block screen  CFL2_fnN_transition.jpeg ("Pass 1") / transition2 / transition3, next
  Each trial, on CFL2_fnN_transition4.jpeg (fn 3: CFL2_fn3_background.jpeg):
    training_response  ball (+ cannon for fn 3) at rest for the input; the
                       duck is locked for 2 s, then the child drags it along
                       the track; OK appears after the first move; OK freezes
                       the duck and records response_pct
    training_feedback  the ball flies to true_output; next appears once it lands
Testing      9 trials in 3 blocks: left extrapolation (x < 25), interpolation
             (25-75), right extrapolation (x > 75). Block order and the order
             within each block are shuffled per participant. Each block opens
             with transition4 (fn 3: CFL2_fn3_background) + next. Same screen as training_response, no feedback.
End          CFL2_end video (auto-advance) -> OSF upload (max 20 s) -> ending page
```

Function 4 (exponential) has no CFL2 art, so the startup form only accepts 1-3.

### Per-function mechanics

All geometry is in the "STAGE GEOMETRY" block at the top of `index.html`'s
`<script>`, measured in pixels of the 2112x1188 art (pixel scans of
`CFL2_fn*_transition*.jpeg`) and converted with `pxX()` / `pxY()`.

* **Ball** (`baseball.png`) is positioned by its visible center. Standard
  ball = 48 px across (as drawn in the transition art). It lands with its bottom on the top of the white line
  (`BALL_LANDING_NUDGE_PX` to adjust).
* **Duck** is drawn at the art's size (291 px wide). The red dot on its glove
  is its position; its feet stand on the line. Track 0% / 100% = the end ticks
  (`TRACKS`).
* **Function 1** (input = distance of the ball from the fork, 0 = in the fork,
  100 = left end of the bar): the ball rolls to the fork, then falls in a half
  parabola onto the track.
* **Function 2** (input = ball diameter): visible diameter = 48 px (the art's
  ball) at x = 0 to 252 px (5.25x) at x = 100, linear (training 99-201 px,
  testing 58-241 px; x = 95 is 5.0x the art's ball). The bigger the ball, the
  closer it lands (y = -0.8x + 90). The ball always sits on the upper tip of
  the fixed slingshot (44.4 deg), at the same offset in ball radii as in the
  art, and is launched along the bar in a parabola.
* **Function 3** (input = cannon angle, uniform: angle = 1.8 x, so 0 deg = barrel
  straight up, 90 deg = flat toward the track, 180 deg = straight down; training
  x 25-75 = 45-135 deg in 18 deg steps). Output = y = max(0, 100 - 2.25|x-50|)
  (inverted V). Trials and testing block screens use `CFL2_fn3_background.jpeg`
  (no cannon); `launcher.png` (0.18x) rotates around the wheel hub (489, 584)
  with `wheel.png` (0.187x) on top and the ball 174 px out along the barrel.
  Flight (`fn3FlightPx`):
    angle < 90: projectile arc launched along the barrel -- steeper = higher.
    angle 90-180: half parabola -- leaves the muzzle horizontally and falls
                  with t^2 to the landing spot.
  | x | angle | y |
  |---|---|---|
  | 5 / 95 | 9 / 171 | 0 (track's left end tick, at the foot of the stand) |
  | 13 / 87 | 23.4 / 156.6 | 16.75 |
  | 21 / 79 | 37.8 / 142.2 | 34.75 |
  | 25 / 75 | 45 / 135 | 43.75 |
  | 30 / 70 | 54 / 126 | 55 |
  | 35 / 65 | 63 / 117 | 66.25 |
  | 45 / 55 | 81 / 99 | 88.75 |
  | 50 | 90 | 100 |
* **Buttons** (functions 2 and 3): next/OK sit at 36% from the bottom
  (`.btn-raised` in `css/styles.css`) so they don't cover the duck or track.

## Deploying to GitHub Pages

1. Create a new GitHub repository (e.g., `baseball-duck-study`).
2. Push this folder's contents to the repo, preserving folder structure.
3. In the repo on github.com: **Settings** → **Pages** → under "Build and
   deployment", set **Source** to "Deploy from a branch", **Branch** to `main`
   and folder to `/ (root)`. Click **Save**.
4. Wait ~1 minute. Your experiment URL will be:
   `https://<your-username>.github.io/<repo-name>/`

## Running a Session

1. Open the study URL on the device, **held in landscape**. A rotate-device
   overlay covers the study if it's in portrait (see `#orientation-lock` in
   `css/styles.css`).
2. Fill in the experimenter startup form: Participant ID, Age (3–12), and
   Function (1 = positive linear, 2 = negative linear, 3 = inverted V; see
   `config/functions.js`).
3. Click "Start Session" → hand the device to the child.
4. At session end, the ending page shows whether the OSF upload worked.
   Tap **Save data file** (and Download, if Safari asks) for a local copy.
   If the upload failed, tap **Retry OSF upload**. Filename is the random
   10-character subject ID, e.g. `aB3dE7fG2h.csv`.
5. Reload the page (or navigate back to the URL) to start the next child.
   Any session that never reached OSF is listed at the top of the startup
   form, with Upload / Download / Delete buttons.

iPad checklist: Low Power Mode off, Auto-Lock off (or long), normal (not
Private) Safari tab, don't switch apps during a session.

URL query params for quick testing/reruns: `?pid=1&age=6&fn=1`.

## Assets

Used by `index.html`: `main.jpeg`, `CFL2_fn{1,2,3}_transition{,2,3,4}.jpeg`,
`CFL2_fn3_background.jpeg`, `baseball.png`, `duck.png`, `launcher.png` +
`wheel.png` (function 3),
`next_button.png`, `ok_button.png`; `background2.mp3`, `button_click.mp3`,
`ok_button_click.mp3`; `CFL2_fn{1,2,3}_intro.mp4`, `CFL2_end.mp4`. The
narration audio (`Audio_*.m4a/mp3`), `apple.png`, `ball.png`, `slingshot.png` and
`CFL-12.m4a` are no longer referenced.

## Data saving

All of this lives at the top of `index.html`'s `<script>` (`PIPE_EXPERIMENT_ID`,
`uploadToDataPipe`, `downloadCSV`, the localStorage backup helpers) and in the
"Data save" section at the end of `runExperiment()`.

1. **OSF upload.** After the end video, the data is POSTed straight to the
   DataPipe API (`PIPE_EXPERIMENT_ID`), uncompressed, with one retry if no
   reply comes back, and a hard 20 s limit — the study always moves on to the
   ending page. The result is recorded in the data (`task == 'save_upload'`:
   `upload_ok`, `upload_status`, `upload_message`, `upload_attempts`).
   `@jspsych-contrib/plugin-pipe` is no longer used: its 0.6.0 release
   gzip-compresses uploads, which Safari 16.4–16.x corrupts above ~35 KB
   (WebKit bug 254021), and its request has no timeout.
2. **Ending page.** Shows "Uploaded to OSF ✓" or the failure reason
   (`timeout`, `network_error`, or DataPipe's error code such as
   `DATA_COLLECTION_NOT_ACTIVE`). "Save data file" downloads the CSV — it's a
   tap rather than automatic because iPad Safari blocks/prompts on downloads
   that don't come from a tap. "Retry OSF upload" appears on failure.
3. **Device backup.** After every trial the data so far is saved in the
   browser's localStorage (`baseball_duck_backup_<subject_id>`), and removed
   once the OSF upload succeeds. If the tab reloads mid-session or the upload
   fails, the startup form lists the session for upload/download
   (incomplete sessions save as `<subject_id>_partial.csv`).

The `stimulus` column (each screen's full HTML) is dropped from all saved
data: it was ~80% of the file for function 3.

If OSF uploads fail, the ending page's reason tells you where to look. For
DataPipe error codes, check the DataPipe dashboard: **"Enable data
collection"** must be on, the OSF project must still be linked, no session
limit reached, and the experiment ID in `index.html` must match. `timeout` /
`network_error` point at the device's network (school Wi-Fi filters,
captive portals, VPN/content blockers).

## Input Compatibility

Drag interactions (the duck) use the same unified pointer/touch handling
as star_farm, ported to `trials/custom_plugins.js` and actually wired up
here via `attachUnifiedInput()`:
- **Pointer events** (modern API) handle mouse, touch, and stylus in one
  code path on all current browsers including iPad Safari 13+.
- **Fallback path** for older browsers pairs `mousedown`/`touchstart`.
- **Multi-touch protection** ignores extra pointers (e.g., a resting palm).

Dragging stops wherever the pointer/touch is released and can be picked up
and moved again; the OK button only appears after the first drag, and
locks the sprite in place when pressed.

## File Structure

```
baseball_duck/
├── index.html                    # entry point: startup form + full timeline
├── config/
│   └── functions.js              # same formulas as star_farm, trimmed to 3 training sweeps
├── trials/
│   └── custom_plugins.js         # attachUnifiedInput() — mouse/touch/pen drag helper
├── css/
│   └── styles.css                # landscape (16:9) aspect-locked stage + orientation lock
├── assets/
│   ├── images/
│   ├── audio/
│   └── videos/
└── README.md
```

## Data Output Columns

One row per trial. Columns of note:

**Session-level** (same on every row): `subject_id`, `pid`, `age`,
`function_number`, `user_agent`, `touch_points` (>0 on iPad — iPad Safari
reports a Mac user agent), `screen_size`, `viewport_at_start`,
`study_completion_timestamp`, `js_errors` (any script errors during the
session).

**Trial-level**: `task` (`intro`, `intro_video`,
`training_block_1_intro`..`training_block_3_intro`, `training_response`,
`training_feedback`, `testing_block_intro`, `testing`, `end`),
`input_value` (x, 0-100), `true_output` (y, 0-100), `response_pct` (duck's
red dot on the track, 0-100), `trial_index`, `training_block` (1-3),
`test_block_type` (`left_extrapolation` / `interpolation` /
`right_extrapolation`), `test_block_position` (1-3), `canonical_index`
(testing only: which item from `functions.js`), `interacted`,
`first_move_rt_ms` (from trial start, so always >= 2000 ms).
Session-level `test_block_order` lists the 3 testing blocks in the order
shown. Function 2 rows carry `ball_diameter_pct` (visible diameter, % of
stage width); function 3 rows carry `launch_angle_deg` (0 = up, 180 = down).

Video rows add `video_autoplay_blocked` (the Play fallback button had to be
shown) and `video_completed` (false = the video never finished and the
trial's time limit ended it).

Filter on `task == 'training_response'` or `task == 'testing'` for the
child's predictions; `task == 'training_feedback'` rows carry the same
`input_value`/`true_output` for reference but no response.
