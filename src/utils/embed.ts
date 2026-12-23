/**
 * Komunikasi dengan aplikasi host (misalnya aplikasi buku) saat simulasi
 * di-embed lewat <iframe> di dalam modal/dialog.
 *
 * Saat tombol tutup ditekan, simulasi mengirim pesan ke window parent:
 *   { type: 'close', source: 'sekolah-data-challenge' }
 * Host cukup mendengarkan event `message` dan menutup modal-nya.
 */
export const EMBED_SOURCE = 'sekolah-data-challenge';

export const isEmbedded = (): boolean => {
  try {
    return window.self !== window.top;
  } catch {
    // Akses ke window.top diblokir lintas origin: berarti pasti di dalam iframe.
    return true;
  }
};

export const requestCloseSimulation = async (): Promise<void> => {
  // Keluar dari layar penuh dulu, supaya modal host terlihat lagi.
  if (document.fullscreenElement && document.exitFullscreen) {
    try {
      await document.exitFullscreen();
    } catch {
      // abaikan
    }
  }

  if (isEmbedded()) {
    window.parent.postMessage({ type: 'close', source: EMBED_SOURCE }, '*');
    return;
  }

  // Dibuka langsung (bukan iframe): hanya bisa ditutup jika tab dibuka lewat window.open.
  window.close();
};
