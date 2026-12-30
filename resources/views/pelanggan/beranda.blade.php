@extends('layouts.app')
@section('title', 'Beranda')
@section('content')
<section class="bg-cover bg-center px-6 py-28" style="background-image:linear-gradient(#000a,#000c),url('/images/fotoutama.jpeg')">
    <h1 class="text-5xl font-extrabold md:text-7xl">WORKOUT<br><span class="text-fit-red">ANYTIME.</span></h1>
    <p class="mt-4 max-w-lg">Nikmati pengalaman workout lebih mudah bersama personal trainer profesional langsung dari rumahmu.</p>
    <a href="/blade/booking" class="mt-6 inline-block rounded-full bg-fit-red px-6 py-3 font-semibold">BOOK YOUR SESSION</a>
</section>
<section class="grid gap-4 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
    @foreach (['Workout di Rumah' => 'Trainer datang langsung ke lokasi pilihanmu.', 'Personal Trainer' => 'Pendampingan latihan secara langsung.', 'Jadwal Fleksibel' => 'Pilih waktu yang tersedia lewat sistem booking.', 'Program' => 'Pilihan program workout yang sesuai.'] as $judul => $isi)
        <div class="rounded-2xl bg-black-88 p-5"><h3 class="font-bold">{{ $judul }}</h3><p class="mt-2 text-sm text-gray-soft">{{ $isi }}</p></div>
    @endforeach
</section>
@include('partials.kartu-program')
<section class="px-6 py-12">
    <h2 class="text-3xl font-bold">Cara Booking</h2>
    <ol class="mt-6 grid list-inside list-decimal gap-4 md:grid-cols-4">
        @foreach (['Pilih Program', 'Tentukan Jadwal', 'Isi Data Pemesanan', 'Konfirmasi Booking'] as $langkah)
            <li class="rounded-2xl bg-black-88 p-5">{{ $langkah }}</li>
        @endforeach
    </ol>
</section>
@endsection
