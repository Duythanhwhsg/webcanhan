#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use std::{net::{TcpStream, ToSocketAddrs}, sync::mpsc, thread, time::Duration};
use tauri::{webview::NewWindowResponse, Url, WebviewUrl, WebviewWindowBuilder};

const MAY_CHU: &str = "duythanhwhsg.github.io";
const TRANG: &str = "https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/";

/// Có mạng thì mở bản web mới nhất, không thì mở bản kèm trong phần mềm.
fn co_mang() -> bool {
    let (gui, nhan) = mpsc::channel();
    thread::spawn(move || {
        let ok = (MAY_CHU, 443).to_socket_addrs().map(|mut a| a.any(|d| TcpStream::connect_timeout(&d, Duration::from_millis(1200)).is_ok())).unwrap_or(false);
        let _ = gui.send(ok);
    });
    nhan.recv_timeout(Duration::from_secs(3)).unwrap_or(false)
}

/// Chỉ trang chính ở trong cửa sổ phần mềm.
fn trong_app(u: &Url) -> bool {
    match u.scheme() {
        "tauri" | "about" => true,
        "http" | "https" => match u.host_str() {
            Some("tauri.localhost") => true,
            Some(h) if h == MAY_CHU => matches!(u.path(), "/webcanhan/tiem-o-cam/" | "/webcanhan/tiem-o-cam/index.html"),
            _ => false,
        },
        _ => false,
    }
}

/// Link khác mở bằng trình duyệt, ứng dụng gọi điện hoặc email của máy.
fn mo_ngoai(u: &Url) {
    if matches!(u.scheme(), "http" | "https" | "mailto" | "tel") {
        let mut s = u.to_string();
        if let Some(r) = s.strip_prefix("tauri://localhost/").or_else(|| s.strip_prefix("http://tauri.localhost/")) {
            s = format!("https://{MAY_CHU}/webcanhan/tiem-o-cam/{r}");
        }
        let _ = open::that_detached(s);
    } else if u.scheme() == "tauri" {
        let _ = open::that_detached(format!("https://{MAY_CHU}/webcanhan/tiem-o-cam{}", u.path()));
    }
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let url = if co_mang() { WebviewUrl::External(TRANG.parse()?) } else { WebviewUrl::App("index.html".into()) };
            WebviewWindowBuilder::new(app, "main", url)
                .title("Tiệm Ổ Cắm")
                .inner_size(1180.0, 800.0)
                .min_inner_size(360.0, 560.0)
                .center()
                .initialization_script("window.TRONG_APP = true; document.documentElement?.classList.add('trongapp'); addEventListener('DOMContentLoaded', () => document.querySelectorAll('a.tai').forEach(a => a.remove()));")
                .on_navigation(|u| { let ok = trong_app(u); if !ok { mo_ngoai(u) } ok })
                .on_new_window(|u, _| { mo_ngoai(&u); NewWindowResponse::Deny })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Không mở được phần mềm");
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn chi_trang_chinh_o_trong_app() {
        for (s, ok) in [
            (TRANG, true), ("https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/#sp-nx30", true), ("tauri://localhost/index.html", true), ("http://tauri.localhost/", true),
            ("https://duythanhwhsg.github.io/webcanhan/quan-ly-nhan-su/", false), ("https://duythanhwhsg.github.io/webcanhan/", false), ("https://shop.tiktok.com/vn/pdp/1731318560699549485", false), ("https://shopee.vn/product/1454455021/56502939507", false), ("https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/tai-app/", false),
            ("https://duythanhwhsg.github.io.example.com/webcanhan/", false),
        ] { assert_eq!(trong_app(&s.parse().unwrap()), ok, "{s}"); }
    }
}
