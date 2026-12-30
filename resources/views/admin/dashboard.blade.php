@extends('layouts.app')
@section('title', 'Dashboard Admin')
@section('admin')
<div class="min-h-screen md:flex">
    <aside class="grid content-start gap-3 bg-black-88 p-6 md:w-56">
        @foreach (['Dashboard', 'Kelola Booking', 'Kelola Jadwal', 'Kelola Cash', 'Kelola Galeri', 'Kelola Informasi', 'Buku Laporan'] as $menu)
            <span class="{{ $loop->first ? 'font-bold text-fit-red' : '' }}">{{ $menu }}</span>
        @endforeach
    </aside>
    <main class="flex-1 p-6">
        <h1 class="text-2xl font-bold">Dashboard</h1>
        <div class="mt-4 grid gap-4 sm:grid-cols-3">
            @foreach (['Total Booking', 'Total Pelanggan', 'Total Pendapatan'] as $judul)
                <div class="rounded-2xl bg-black-88 p-5"><p class="text-gray-soft">{{ $judul }}</p><p class="text-3xl font-bold">0</p></div>
            @endforeach
        </div>
        <div class="mt-6 overflow-x-auto">
            <table class="w-full text-left text-sm">
                <tr class="text-gray-soft">@foreach (['Kode', 'Pelanggan', 'Program', 'Jadwal', 'Status'] as $kolom)<th class="p-3">{{ $kolom }}</th>@endforeach</tr>
                <tr><td colspan="5" class="p-3">Belum ada data booking.</td></tr>
            </table>
        </div>
    </main>
</div>
@endsection
