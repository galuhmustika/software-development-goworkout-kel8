
import { useState } from 'react'
import {
  FiUser,
  FiPhone,
  FiUsers,
  FiMapPin,
  FiNavigation,
  FiTarget,
  FiHeart,
  FiCreditCard,
  FiMap,
  FiInfo,
  FiLink,
} from 'react-icons/fi'

function DataPelanggan({ dataBooking, updateData }) {
  const [statusLokasi, setStatusLokasi] = useState('')
  const [memuatLokasi, setMemuatLokasi] = useState(false)

  const [metodeLokasi, setMetodeLokasi] = useState(() => {
    if (
      dataBooking.latitude != null &&
      dataBooking.longitude != null
    ) {
      return 'gps'
    }

    if (dataBooking.maps) return 'maps'

    return ''
  })

  const inputStyle =
    'w-full rounded-xl border border-white/10 bg-[#1F1F1F] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-fit-red'

  const labelStyle =
    'mb-2 block text-sm font-semibold text-white'

  // METODE PEMBAYARAN
  const metodePembayaran = [
    {
      id: 'cash',
      nama: 'Cash',
      deskripsi: 'Bayar secara tunai',
      icon: FiCreditCard,
    },
    {
      id: 'qris',
      nama: 'QRIS',
      deskripsi: 'Bayar melalui QRIS',
      icon: FiCreditCard,
    },
    {
      id: 'transfer_bri',
      nama: 'Transfer BRI',
      deskripsi: 'Transfer melalui bank',
      icon: FiCreditCard,
    },
  ]

  const programGrup = dataBooking.program === 'group'

  // PILIH GPS
  const gunakanLokasiSaatIni = () => {
    setMetodeLokasi('gps')
    setStatusLokasi('')
    setMemuatLokasi(false)

    // Hapus data lokasi Google Maps sebelumnya
    updateData('maps', '')
    updateData('latitude', null)
    updateData('longitude', null)

    if (!navigator.geolocation) {
      setStatusLokasi(
        'Browser tidak mendukung fitur lokasi. Silakan gunakan tautan Google Maps.'
      )
      return
    }

    setMemuatLokasi(true)
    setStatusLokasi('Meminta izin akses lokasi...')

    navigator.geolocation.getCurrentPosition(
      (posisi) => {
        const latitude = posisi.coords.latitude
        const longitude = posisi.coords.longitude

        updateData('latitude', latitude)
        updateData('longitude', longitude)

        // Tetap mengisi field alamat untuk kompatibilitas backend lama
        updateData(
          'alamat',
          `Lokasi GPS: ${latitude}, ${longitude}`
        )

        setStatusLokasi(
          'Lokasi berhasil didapatkan.'
        )

        setMemuatLokasi(false)
      },

      (error) => {
        let pesan = 'Tidak dapat mengambil lokasi.'

        if (error.code === error.PERMISSION_DENIED) {
          pesan =
            'Izin lokasi ditolak. Aktifkan izin lokasi browser atau gunakan tautan Google Maps.'
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          pesan =
            'Informasi lokasi tidak tersedia. Silakan coba kembali.'
        } else if (error.code === error.TIMEOUT) {
          pesan =
            'Waktu permintaan lokasi habis. Silakan coba kembali.'
        }

        setStatusLokasi(pesan)
        setMemuatLokasi(false)
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    )
  }

  // PILIH GOOGLE MAPS
  const gunakanTautanMaps = () => {
    setMetodeLokasi('maps')
    setStatusLokasi('')
    setMemuatLokasi(false)

    // Hapus koordinat GPS sebelumnya
    updateData('latitude', null)
    updateData('longitude', null)

    // Hapus alamat GPS sebelumnya
    updateData('alamat', '')
    updateData('maps', '')
  }

  // INPUT TAUTAN GOOGLE MAPS
  const handleMapsChange = (value) => {
    updateData('maps', value)

    // Field alamat tetap terisi untuk validasi backend lama
    updateData(
      'alamat',
      value.trim() ? `Lokasi Google Maps: ${value.trim()}` : ''
    )
  }

  // PEMBAYARAN
  const pilihPembayaran = (metode) => {
    updateData('metodePembayaran', metode)
  }

  // PENGINGAT BUKTI PEMBAYARAN
  const PeringatanPembayaran = () => (
    <div className="mt-5 rounded-xl border border-fit-red/30 bg-fit-red/5 p-4 text-left">
      <div className="flex items-center gap-2">
        <FiInfo className="shrink-0 text-fit-red" size={18} />

        <h5 className="text-sm font-bold text-white">
          Jangan Lupa Bukti Pembayaran!
        </h5>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-gray-soft">
        Setelah pembayaran berhasil, simpan atau screenshot
        bukti transaksi dari aplikasi pembayaranmu. Bukti
        pembayaran dapat dilampirkan saat menghubungi admin
        melalui WhatsApp pada halaman booking berhasil.
      </p>
    </div>
  )

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Data Pelanggan
        </h2>

        <p className="mt-2 text-sm text-gray-soft">
          Lengkapi informasi diri dan lokasi latihan kamu.
        </p>
      </div>

      {/* DATA PELANGGAN */}
      <section className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* NAMA */}
          <div>
            <label className={labelStyle}>
              Nama Lengkap <span className="text-fit-red">*</span>
            </label>

            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                type="text"
                value={dataBooking.nama || ''}
                onChange={(e) =>
                  updateData('nama', e.target.value)
                }
                placeholder="Masukkan nama lengkap"
                className={`${inputStyle} pl-11`}
              />
            </div>
          </div>

          {/* WHATSAPP */}
          <div>
            <label className={labelStyle}>
              Nomor WhatsApp <span className="text-fit-red">*</span>
            </label>

            <div className="relative">
              <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                type="tel"
                value={dataBooking.whatsapp || ''}
                onChange={(e) =>
                  updateData('whatsapp', e.target.value)
                }
                placeholder="Contoh: 081234567890"
                className={`${inputStyle} pl-11`}
              />
            </div>
          </div>

          {/* JENIS KELAMIN */}
          <div>
            <label className={labelStyle}>
              Jenis Kelamin <span className="text-fit-red">*</span>
            </label>

            <select
              value={dataBooking.jenisKelamin || ''}
              onChange={(e) =>
                updateData('jenisKelamin', e.target.value)
              }
              className={inputStyle}
            >
              <option value="" disabled>
                Pilih jenis kelamin
              </option>

              <option value="Laki-laki">
                Laki-laki
              </option>

              <option value="Perempuan">
                Perempuan
              </option>
            </select>
          </div>

          {/* JUMLAH PESERTA GROUP */}
          {programGrup && (
            <div>
              <label className={labelStyle}>
                Jumlah Peserta <span className="text-fit-red">*</span>
              </label>

              <div className="relative">
                <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="number"
                  min="2"
                  value={dataBooking.jumlahPeserta || '2'}
                  onChange={(e) =>
                    updateData('jumlahPeserta', e.target.value)
                  }
                  placeholder="Masukkan jumlah peserta"
                  className={`${inputStyle} pl-11`}
                />
              </div>

              <p className="mt-2 text-xs text-gray-soft">
                Program Group Home diikuti minimal 2 orang.
              </p>
            </div>
          )}

          {/* JUMLAH PESERTA PERSONAL */}
          {!programGrup && (
            <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <p className="text-xs text-gray-soft">
                Jumlah Peserta
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                1 Orang
              </p>

              <p className="mt-1 text-xs text-gray-soft">
                Program Personal Home otomatis untuk 1 orang.
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* INFORMASI LATIHAN */}
      <section className="space-y-5">
        <div>
          <h3 className="font-bold text-white">
            Informasi Latihan
          </h3>

          <p className="mt-1 text-xs text-gray-soft">
            Informasi ini membantu pelatih menyesuaikan latihan.
          </p>
        </div>

        {/* KONDISI KESEHATAN */}
        <div>
          <label className={labelStyle}>
            <FiHeart className="mr-2 inline text-fit-red" />
            Deskripsi Kondisi Kesehatan
          </label>

          <textarea
            rows="3"
            value={dataBooking.kondisi || ''}
            onChange={(e) =>
              updateData('kondisi', e.target.value)
            }
            placeholder="Contoh: Memiliki riwayat cedera lutut, asma, atau kondisi khusus lainnya. Jika tidak ada, tuliskan Tidak ada."
            className={`${inputStyle} resize-none`}
          />
        </div>

        {/* TUJUAN LATIHAN */}
        <div>
          <label className={labelStyle}>
            <FiTarget className="mr-2 inline text-fit-red" />
            Tujuan Latihan
          </label>

          <textarea
            rows="3"
            value={dataBooking.tujuan || ''}
            onChange={(e) =>
              updateData('tujuan', e.target.value)
            }
            placeholder="Contoh: Membentuk otot, menurunkan berat badan, meningkatkan stamina, atau menjaga kebugaran."
            className={`${inputStyle} resize-none`}
          />
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* LOKASI LATIHAN */}
      <section className="space-y-5">

        {/* HEADER LOKASI */}
        <div>
          <h3 className="font-bold text-white">
            Lokasi Latihan
          </h3>

          <p className="mt-1 text-xs text-gray-soft">
            Tentukan lokasi tempat workout akan dilaksanakan.
          </p>
        </div>

        {/* PILIH METODE LOKASI */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#1F1F1F] p-4">

          {/* JUDUL */}
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-fit-red/10 p-3">
              <FiMap className="text-fit-red" size={20} />
            </div>

            <div className="flex-1">
              <h4 className="text-sm font-semibold text-white">
                Tentukan Titik Lokasi
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-gray-soft">
                Pilih salah satu cara untuk menentukan titik lokasi latihan.
              </p>
            </div>
          </div>

          {/* PILIHAN METODE */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {/* GPS */}
            <button
              type="button"
              onClick={gunakanLokasiSaatIni}
              disabled={memuatLokasi}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition ${
                metodeLokasi === 'gps'
                  ? 'border-fit-red bg-fit-red/10 text-fit-red'
                  : 'border-white/10 bg-black/30 text-gray-soft hover:border-fit-red/50'
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <FiNavigation size={17} />

              {memuatLokasi
                ? 'Mengambil lokasi...'
                : 'Gunakan Lokasi Saat Ini'}
            </button>

            {/* GOOGLE MAPS */}
            <button
              type="button"
              onClick={gunakanTautanMaps}
              disabled={memuatLokasi}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition ${
                metodeLokasi === 'maps'
                  ? 'border-fit-red bg-fit-red/10 text-fit-red'
                  : 'border-white/10 bg-black/30 text-gray-soft hover:border-fit-red/50'
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <FiLink size={17} />
              Gunakan Tautan Google Maps
            </button>
          </div>

          {/* TAMPILAN GPS */}
          {metodeLokasi === 'gps' && (
            <div className="space-y-3">

              <div className="flex min-h-[150px] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/40 p-5 text-center">

                <FiMapPin
                  size={30}
                  className="mb-3 text-fit-red"
                />

                <p className="text-sm font-semibold text-white">
                  Lokasi GPS
                </p>

                {dataBooking.latitude != null &&
                dataBooking.longitude != null ? (
                  <>
                    <p className="mt-2 text-xs text-gray-soft">
                      Lokasi berhasil didapatkan.
                    </p>

                    <p className="mt-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-soft">
                      {Number(dataBooking.latitude).toFixed(6)},{' '}
                      {Number(dataBooking.longitude).toFixed(6)}
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-xs text-gray-soft">
                    {memuatLokasi
                      ? 'Sedang mengambil koordinat lokasi...'
                      : 'Belum ada koordinat. Silakan coba kembali.'}
                  </p>
                )}
              </div>

              <p className="text-xs leading-relaxed text-gray-soft">
                <FiInfo className="mr-1 inline text-fit-red" />
                Lokasi akan disimpan berdasarkan koordinat GPS.
              </p>
            </div>
          )}

          {/* INPUT GOOGLE MAPS */}
          {metodeLokasi === 'maps' && (
            <div className="space-y-3">

              <div>
                <label className={labelStyle}>
                  Tautan Google Maps{' '}
                  <span className="text-fit-red">*</span>
                </label>

                <div className="relative">
                  <FiLink className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                  <input
                    type="url"
                    value={dataBooking.maps || ''}
                    onChange={(e) =>
                      handleMapsChange(e.target.value)
                    }
                    placeholder="Tempel tautan Google Maps di sini"
                    className={`${inputStyle} pl-11`}
                  />
                </div>
              </div>

              <p className="text-xs leading-relaxed text-gray-soft">
                <FiInfo className="mr-1 inline text-fit-red" />
                Buka Google Maps, pilih lokasi rumah, lalu salin
                tautannya dan tempelkan di sini.
              </p>
            </div>
          )}

          {/* BELUM MEMILIH METODE */}
          {!metodeLokasi && (
            <div className="rounded-xl border border-dashed border-white/20 bg-black/30 p-5 text-center">

              <FiMapPin
                size={28}
                className="mx-auto mb-3 text-gray-soft"
              />

              <p className="text-sm font-semibold text-white">
                Lokasi Belum Dipilih
              </p>

              <p className="mt-2 text-xs leading-relaxed text-gray-soft">
                Silakan pilih Gunakan Lokasi Saat Ini atau
                Gunakan Tautan Google Maps.
              </p>
            </div>
          )}

          {/* STATUS LOKASI */}
          {statusLokasi && (
            <div className={`rounded-lg border p-3 text-xs leading-relaxed ${
              dataBooking.latitude != null &&
              dataBooking.longitude != null
                ? 'border-green-500/30 bg-green-500/10 text-green-400'
                : 'border-fit-red/30 bg-fit-red/5 text-gray-soft'
            }`}>
              {statusLokasi}
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* METODE PEMBAYARAN */}
      <section className="space-y-5">

        <div>
          <h3 className="font-bold text-white">
            Metode Pembayaran
          </h3>

          <p className="mt-1 text-xs text-gray-soft">
            Pilih metode pembayaran yang ingin kamu gunakan.
          </p>
        </div>

        {/* PILIHAN PEMBAYARAN */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

          {metodePembayaran.map((metode) => {
            const Icon = metode.icon

            const terpilih =
              dataBooking.metodePembayaran === metode.id

            return (
              <button
                key={metode.id}
                type="button"
                onClick={() => pilihPembayaran(metode.id)}
                className={`rounded-xl border p-4 text-left transition ${
                  terpilih
                    ? 'border-fit-red bg-fit-red/10'
                    : 'border-white/10 bg-[#1F1F1F] hover:border-white/30'
                }`}
              >
                <Icon
                  size={22}
                  className={
                    terpilih
                      ? 'text-fit-red'
                      : 'text-gray-soft'
                  }
                />

                <p className="mt-3 text-sm font-bold text-white">
                  {metode.nama}
                </p>

                <p className="mt-1 text-xs text-gray-soft">
                  {metode.deskripsi}
                </p>
              </button>
            )
          })}
        </div>

        {/* DETAIL CASH */}
        {dataBooking.metodePembayaran === 'cash' && (
          <div className="rounded-xl border border-fit-red/30 bg-fit-red/5 p-4">

            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FiInfo className="text-fit-red" />
              Pembayaran Cash
            </div>

            <p className="mt-2 text-xs leading-relaxed text-gray-soft">
              Pembayaran dilakukan secara tunai sesuai instruksi
              admin Go Work Out Kediri.
            </p>
          </div>
        )}

        {/* DETAIL QRIS */}
        {dataBooking.metodePembayaran === 'qris' && (
          <div className="rounded-xl border border-white/10 bg-[#1F1F1F] p-5 text-center">

            <FiCreditCard
              className="mx-auto mb-2 text-fit-red"
              size={22}
            />

            <h4 className="font-semibold text-white">
              Pembayaran melalui QRIS
            </h4>

            <div className="mx-auto mt-4 flex w-full max-w-[260px] items-center justify-center rounded-xl bg-white p-3">
              <img
                src="/images/qris.jpeg"
                alt="Barcode QRIS Go Work Out Kediri"
                className="h-auto w-full object-contain"
              />
            </div>

            <p className="mt-3 text-xs leading-relaxed text-gray-soft">
              Scan barcode QRIS di atas menggunakan aplikasi
              pembayaran yang mendukung QRIS.
            </p>

            <PeringatanPembayaran />
          </div>
        )}

        {/* DETAIL TRANSFER BRI */}
        {dataBooking.metodePembayaran === 'transfer_bri' && (
          <div className="rounded-xl border border-white/10 bg-[#1F1F1F] p-5">

            <div className="flex items-center gap-2">
              <FiCreditCard className="text-fit-red" size={22} />

              <h4 className="font-semibold text-white">
                Transfer Bank BRI
              </h4>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-gray-soft">
              Silakan lakukan transfer melalui rekening BRI
              Go Work Out Kediri.
            </p>

            <div className="mt-4 rounded-xl bg-black/40 p-4">
              <p className="text-xs text-gray-soft">
                Nomor Rekening
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                625401026220536
              </p>
            </div>

            <div className="mt-3 rounded-xl bg-black/40 p-4">
              <p className="text-xs text-gray-soft">
                Atas Nama
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                Elok Ayu
              </p>
            </div>

            <PeringatanPembayaran />
          </div>
        )}
      </section>
    </div>
  )
}

export default DataPelanggan
