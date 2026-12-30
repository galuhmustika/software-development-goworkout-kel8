// API TIRUAN: tidak ada request ke server.
// Tim backend: ganti file ini dengan instance axios. Lihat KONTRAK_API.md.
import { pelatih, jadwal, galeri, booking, informasi, dashboard, laporan } from './dataContoh'

const balas = (data) =>
  Promise.resolve({ data: { success: true, message: 'Mode tampilan (data contoh)', data } })

const contohGet = {
  '/pelatih': pelatih,
  '/jadwal': jadwal,
  '/galeri': galeri,
  '/informasi-layanan': informasi,
  '/admin/booking': booking,
  '/admin/dashboard': dashboard,
  '/admin/laporan': laporan,
}

const api = {
  get: (url, config) => {
    // Jadwal contoh mengikuti tanggal yang dipilih pelanggan.
    const tanggal = config?.params?.tanggal
    if (url === '/jadwal' && tanggal) return balas(jadwal.map((j) => ({ ...j, tanggal })))
    return balas(contohGet[url] ?? [])
  },
  post: (url) => {
    if (url === '/login') return balas({ token: 'token-contoh', nama: 'Admin Contoh' })
    if (url === '/booking') return balas({ kode_booking: 'CONTOH-001' })
    return balas({})
  },
  put: (url, body) => balas(body),
  patch: (url, body) => balas(body),
  delete: () => balas({}),
}

export default api
