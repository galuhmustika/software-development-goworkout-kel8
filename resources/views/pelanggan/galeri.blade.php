@extends('layouts.app')
@section('title', 'Galeri')
@section('content')
<h1 class="px-6 pt-16 text-5xl font-extrabold">OUR <span class="text-fit-red">GALLERY</span></h1>
<p class="px-6 pt-3 text-gray-soft">Dokumentasi kegiatan dan perjalanan latihan bersama Go Work Out Kediri.</p>
<section class="grid gap-4 px-6 py-12 sm:grid-cols-3">
    <img src="/images/fotoutama.jpeg" alt="Dokumentasi latihan" class="aspect-square w-full rounded-2xl object-cover">
</section>
@endsection
