#!/bin/sh
# Đóng gói APK. Cần: aapt, zipalign, apksigner, dalvik-exchange, JDK, android.jar. KHOA là file khóa ký, MATKHAU là mật khẩu.
set -e
cd "$(dirname "$0")"; T=$(mktemp -d); J=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
sh ../gom-web.sh; mkdir -p "$T/assets" "$T/c" "$T/gen"; cp -r ../web "$T/assets/web"
aapt package -f -m -J "$T/gen" -M AndroidManifest.xml -S res -A "$T/assets" -I "$J" -F "$T/a.apk"
javac -nowarn --release 8 -cp "$J" -d "$T/c" $(find src "$T/gen" -name '*.java') 2>&1 | grep -v '^Picked\|warning\|^Note' || true
dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" "$T/c"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f -p 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KHOA" --ks-pass "env:MATKHAU" --out "$1" "$T/b.apk"
rm -rf "$T" "$1.idsig"
