# Untuk tim backend

Tampilan saat ini memakai data contoh (`resources/js/services/`). Setiap respons berbentuk `{ success, message, data }`.

| Method | Endpoint | Dipakai di |
|---|---|---|
| POST | /login (data.token) | Login admin |
| GET | /pelatih | Booking: pilih program |
| GET | /jadwal?tanggal= | Booking, kelola jadwal |
| POST | /booking (data.kode_booking) | Booking pelanggan |
| GET | /galeri | Galeri, kelola galeri |
| GET | /informasi-layanan | Informasi layanan |
| PUT | /admin/informasi-layanan | Kelola informasi |
| GET | /admin/dashboard, /admin/booking, /admin/laporan | Dashboard, laporan |
| PUT/PATCH | /admin/booking/{id}, /admin/booking/{id}/status | Kelola booking |
| POST/PUT/DELETE | /admin/jadwal | Kelola jadwal |
| POST/DELETE | /admin/galeri | Kelola galeri |

Path dan payload yang pasti ada di pemanggilan `api.*` pada tiap halaman. Nama field contoh ada di `dataContoh.js`.

Menyambungkan: `npm install axios`, ganti `services/api.js` dengan instance axios (`baseURL: '/api'`, header Bearer dari `localStorage.admin_token`), lalu buat `routes/api.php` (`php artisan install:api`).
Keamanan login admin wajib ditangani backend; saat ini login menerima isian apa pun.

## Menjalankan
    composer install
    cp .env.example .env && php artisan key:generate && php artisan migrate
    npm install
    npm run dev        # terminal 1
    php artisan serve  # terminal 2
