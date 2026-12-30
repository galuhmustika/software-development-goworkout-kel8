<?php

use Illuminate\Support\Facades\Route;

// Tampilan versi Blade (statis): /blade, /blade/program, dst.
Route::prefix('blade')->group(function () {
    Route::view('/', 'pelanggan.beranda');
    foreach (['program', 'booking', 'galeri', 'informasi-layanan'] as $halaman) {
        Route::view("/$halaman", "pelanggan.$halaman");
    }
    Route::view('/admin/login', 'admin.login');
    Route::view('/admin/dashboard', 'admin.dashboard');
});

// Tampilan versi React. Route API dibuat backend di routes/api.php.
Route::view('/{any?}', 'app')->where('any', '^(?!api(/|$)).*');
