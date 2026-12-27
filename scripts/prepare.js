const fs = require('fs');
const copy = (a, b) => fs.cpSync('node_modules/' + a, 'www/vendor/' + b, { recursive: true });
copy('@mediapipe/tasks-vision/vision_bundle.mjs', 'vision_bundle.mjs');
copy('@mediapipe/tasks-vision/wasm', 'wasm');
copy('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'font.woff2');
copy('material-symbols/material-symbols-outlined.woff2', 'icons.woff2');
const model = 'www/vendor/gesture_recognizer.task';
if (!fs.existsSync(model)) fetch('https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task')
  .then(r => { if (!r.ok) throw new Error('Model download failed: ' + r.status); return r.arrayBuffer(); })
  .then(b => fs.writeFileSync(model, Buffer.from(b)));
