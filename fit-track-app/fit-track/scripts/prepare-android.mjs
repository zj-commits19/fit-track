// 生成 android/ 工程：加摄像头权限、换图标和启动画面。可重复运行。
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, readdirSync, rmSync } from 'node:fs';
const run = c => execSync(c, { stdio: 'inherit' });
run(existsSync('android') ? 'npx cap sync android' : 'npx cap add android');
const main = 'android/app/src/main/', res = main + 'res/';
let m = readFileSync(main + 'AndroidManifest.xml', 'utf8');
if (!m.includes('permission.CAMERA')) {
  m = m.replace('</manifest>', `    <uses-permission android:name="android.permission.CAMERA" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />
</manifest>`);
  writeFileSync(main + 'AndroidManifest.xml', m);
}
for (const d of readdirSync(res)) {
  if (/^mipmap-.*dpi$/.test(d)) for (const f of readdirSync(res + d)) if (f.startsWith('ic_launcher') && f.endsWith('.png')) rmSync(res + d + '/' + f);
  if (d.startsWith('drawable') && existsSync(res + d + '/splash.png')) rmSync(res + d + '/splash.png');
}
const x = res + 'mipmap-xxxhdpi/';
copyFileSync('assets/icon-192.png', x + 'ic_launcher.png');
copyFileSync('assets/icon-192.png', x + 'ic_launcher_round.png');
copyFileSync('assets/foreground-432.png', x + 'ic_launcher_foreground.png');
writeFileSync(res + 'values/ic_launcher_background.xml', '<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#C8102E</color></resources>\n');
writeFileSync(res + 'drawable/splash.xml', '<?xml version="1.0" encoding="utf-8"?>\n<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle"><solid android:color="#C8102E" /></shape>\n');
// 桌面图标名称跟随手机语言
let str = readFileSync(res + 'values/strings.xml', 'utf8');
str = str.replace(/(name="(?:app_name|title_activity_main)">)[^<]*/g, '$1' + 'Lift Path');
writeFileSync(res + 'values/strings.xml', str);
mkdirSync(res + 'values-zh', { recursive: true });
writeFileSync(res + 'values-zh/strings.xml', '<?xml version="1.0" encoding="utf-8"?>\n<resources><string name="app_name">动作轨迹</string><string name="title_activity_main">动作轨迹</string></resources>\n');
console.log('Android 工程已准备好');
