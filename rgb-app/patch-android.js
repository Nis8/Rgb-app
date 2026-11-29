// Adds the extra permissions after `npx cap add android`
const fs=require('fs');
const p='android/app/src/main/AndroidManifest.xml';
let m=fs.readFileSync(p,'utf8');
const add=['RECORD_AUDIO','MODIFY_AUDIO_SETTINGS','FOREGROUND_SERVICE_MICROPHONE','POST_NOTIFICATIONS']
  .filter(x=>!m.includes('android.permission.'+x))
  .map(x=>`    <uses-permission android:name="android.permission.${x}" />\n`).join('');
m=m.replace('</manifest>',add+'</manifest>');
fs.writeFileSync(p,m);
console.log('Manifest patched');
