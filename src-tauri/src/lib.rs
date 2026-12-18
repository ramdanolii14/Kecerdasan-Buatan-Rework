// Akses berkas dibatasi ke lokasi yang dipilih melalui dialog sistem.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .run(tauri::generate_context!())
        .expect("Raisa tidak dapat dijalankan");
}
