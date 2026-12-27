#!/bin/sh
# Chép bản web vào phần mềm, để mở được khi không có mạng
set -e
cd "$(dirname "$0")/.."
rm -rf phan-mem/web && mkdir -p phan-mem/web/quan-ly-nhan-su
cp index.html canh-3d.js favicon.png apple-touch-icon.png phan-mem/web/
cp -r icons phan-mem/web/
cp quan-ly-nhan-su/anh-chia-se.jpg phan-mem/web/quan-ly-nhan-su/
