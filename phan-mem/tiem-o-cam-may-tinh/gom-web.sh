#!/bin/sh
# Chép bản web vào phần mềm, để mở được khi không có mạng (không kèm video và file cài)
set -e
cd "$(dirname "$0")/../.."
W=phan-mem/tiem-o-cam-may-tinh/web
rm -rf "$W" && mkdir -p "$W"
for f in tiem-o-cam/*; do
  case "$f" in *.mp4|*/nguon|*/tai-app) ;; *) cp "$f" "$W/";; esac
done
