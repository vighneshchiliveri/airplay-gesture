const fs = require('fs'), f = 'android/app/src/main/AndroidManifest.xml';
let s = fs.readFileSync(f, 'utf8');
if (!s.includes('permission.CAMERA')) fs.writeFileSync(f, s.replace('<application', '<uses-permission android:name="android.permission.CAMERA" />\n    <application'));
