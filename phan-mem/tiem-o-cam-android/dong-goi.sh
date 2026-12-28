#!/bin/sh
# Đóng gói APK Tiệm Ổ Cắm. Cần: aapt, zipalign, apksigner, dalvik-exchange, JDK. $1 = file ra, WEB = thư mục trang.
set -e
cd "$(dirname "$0")"; T=$(mktemp -d); J=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
mkdir -p "$T/assets/web" "$T/c" "$T/gen"; cp "$WEB"/*.html "$WEB"/*.js "$WEB"/*.css "$WEB"/*.svg "$WEB"/*.jpg "$WEB"/icon-192.png "$T/assets/web/"
aapt package -f -m -J "$T/gen" -M AndroidManifest.xml -S res -A "$T/assets" -I "$J" -F "$T/a.apk"
javac -nowarn --release 8 -cp "$J" -d "$T/c" $(find src "$T/gen" -name '*.java') 2>&1 | grep -v '^Picked\|warning\|^Note' || true
dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" "$T/c"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f -p 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KHOA" --ks-pass "env:MATKHAU" --out "$1" "$T/b.apk"
rm -rf "$T" "$1.idsig"
