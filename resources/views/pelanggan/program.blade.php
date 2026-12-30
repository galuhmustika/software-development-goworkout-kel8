@extends('layouts.app')
@section('title', 'Program')
@section('content')
<h1 class="px-6 pt-16 text-5xl font-extrabold">TRAIN <span class="text-fit-red">YOUR WAY</span></h1>
@include('partials.kartu-program')
<section class="grid grid-cols-2 gap-4 px-6 pb-12 md:grid-cols-4">
    @foreach (['Ardian', 'Erika', 'Galuh', 'Vena'] as $nama)
        <figure><img src="/images/{{ strtolower($nama) }}.jpeg" alt="{{ $nama }}" class="aspect-[3/4] w-full rounded-2xl object-cover"><figcaption class="mt-2 font-semibold">{{ $nama }}</figcaption></figure>
    @endforeach
</section>
@endsection
