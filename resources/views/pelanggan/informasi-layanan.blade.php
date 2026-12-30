@extends('layouts.app')
@section('title', 'Informasi Layanan')
@section('content')
<section class="grid gap-6 px-6 py-12 md:grid-cols-2">
    @foreach (['Area Jangkauan Layanan' => 'Layanan home visit di wilayah Kediri dan sekitarnya.', 'Jam Layanan' => 'Sesi latihan: 07.00, 08.00, 09.00, 10.00, 11.00, dan 19.30 WIB.', 'Biaya Transportasi' => 'Rp5.000 / km. Pada Group Home dikenakan satu kali untuk kelompok.', 'Metode Pembayaran' => 'Cash, QRIS, dan Transfer BRI.'] as $judul => $isi)
        <div class="rounded-2xl bg-black-88 p-6"><h2 class="text-xl font-bold">{{ $judul }}</h2><p class="mt-2 text-gray-soft">{{ $isi }}</p></div>
    @endforeach
    <div class="rounded-2xl bg-black-88 p-6">
        <h2 class="text-xl font-bold">Lokasi Kantor Pelatihan</h2>
        <a href="https://maps.app.goo.gl/mMWsEJZMoJhhGPCT8?g_st=ac" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-fit-red underline">Buka Google Maps</a>
    </div>
</section>
@endsection
