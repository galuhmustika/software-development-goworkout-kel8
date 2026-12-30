// Data contoh untuk tampilan. Hapus file ini setelah backend tersambung.
const d = new Date()
const hariIni = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

export const pelatih = ['Ardian', 'Erika', 'Galuh', 'Vena'].map((nama, i) => ({
  id_pelatih: i + 1,
  nama_pelatih: nama,
  deskripsi: 'Personal Trainer',
  foto: `/images/${nama.toLowerCase()}.jpeg`,
}))

export const jadwal = ['07:00', '09:00', '16:00'].map((jam, i) => ({
  id_jadwal: i + 1,
  tanggal: hariIni,
  jam_mulai: jam,
  jam_selesai: `${String(Number(jam.slice(0, 2)) + 1).padStart(2, '0')}:00`,
  status_ketersediaan: 'Tersedia',
  kuota: 5,
  sisa_kuota: 5,
}))

export const galeri = [
  { id_galeri: 1, judul: 'Latihan bersama', deskripsi: 'Contoh dokumentasi', url: '/images/fotoutama.jpeg', tanggal_upload: hariIni },
]

export const booking = [
  { id: 'CONTOH-001', id_booking: 'CONTOH-001', kode_booking: 'CONTOH-001', nama_pelanggan: 'Pelanggan Contoh', no_whatsapp: '080000000000', nama_program: 'Personal Home', nama_pelatih: 'Ardian', tanggal: hariIni, jam: '07:00', jumlah_pelanggan: 1, total_harga: 30000, metode_pembayaran: 'Cash', status_booking: 'Menunggu Konfirmasi' },
]

export const dashboard = {
  total_pendapatan: 30000,
  pendapatan_bulan_ini: 30000,
  total_booking: booking.length,
  total_pelanggan: 1,
  booking_menunggu: 1,
  distribusi_area: [{ nama_area: 'Mojoroto', jumlah_pelanggan: 1 }],
  booking_terbaru: booking,
}

export const laporan = {
  pendapatan: [
    { id: 'CONTOH-001', tanggal: hariIni, pelanggan: 'Pelanggan Contoh', program: 'Personal Home', metode: 'Cash', jumlah: 30000, status: 'Lunas' },
  ],
  pelanggan: [
    { id: 1, nama: 'Pelanggan Contoh', whatsapp: '080000000000', gender: 'Perempuan', program: 'Personal Home', kecamatan: 'Mojoroto', tanggal: hariIni },
  ],
  booking: [
    { id: 'CONTOH-001', tanggal: hariIni, pelanggan: 'Pelanggan Contoh', program: 'Personal Home', pelatih: 'Ardian', jadwal: '07:00', status: 'Menunggu Konfirmasi' },
  ],
}

export const informasi = {
  wilayah_jangkauan: 'Kota dan Kabupaten Kediri',
  jam_operasional: [],
  metode_pembayaran: [],
}
