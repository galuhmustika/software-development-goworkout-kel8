<header class="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-black px-6 py-3">
    <img src="/logo_goworkout.jpeg" alt="Go Work Out" class="h-12">
    <nav class="flex flex-wrap gap-4 text-sm">
        @foreach (['' => 'Beranda', 'program' => 'Program', 'booking' => 'Booking', 'galeri' => 'Galeri', 'informasi-layanan' => 'Informasi Layanan'] as $url => $label)
            <a href="/blade/{{ $url }}" class="hover:text-fit-red {{ request()->is(rtrim('blade/'.$url, '/')) ? 'text-fit-red' : '' }}">{{ $label }}</a>
        @endforeach
    </nav>
</header>
