# RGB Controller – Android app (Capacitor)

## Sabse aasan: GitHub se free APK (Android Studio nahi chahiye)
1. github.com par new repository banao, is folder ki saari files upload karo (`.github` folder samet).
2. Repo me **Actions** tab -> "Build APK" -> run hone do (~5-8 min).
3. Run khulne par neeche **Artifacts** se `rgb-controller-apk` download karo, zip kholo.
4. `app-debug.apk` phone me install karo ("Install unknown apps" allow karna padega).

## Ya apne laptop par (Node 22 + Android Studio/JDK 21)
```
npm install
npx cap add android
node patch-android.js
npx cap sync android
npx cap open android      # Android Studio me Run dabao
```
HTML badalni ho to `www/index.html` edit karo, phir `npx cap sync android`.

## Pehli baar app kholne par
Notification, mic aur Bluetooth (Nearby devices) permission allow karo.
Battery optimization wala prompt aaye to "Allow" karo, warna lock par Android app ko rok sakta hai.

## Note
- Bluetooth device ka naam `RGB` se shuru hona chahiye (jaise RGB-Controller).
- "Phone media (auto)" button app me hidden hai (WebView me screen-audio capture nahi hota); "Mic" use karo.
