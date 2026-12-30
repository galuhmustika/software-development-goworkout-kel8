<section class="grid gap-6 px-6 py-12 md:grid-cols-2">
    @foreach ([['Personal Home', 'Rp30.000 / sesi', 'Workout secara personal dengan pendampingan trainer yang datang langsung ke lokasi.'], ['Group Home', 'Rp25.000 / orang', 'Workout bersama teman atau keluarga dalam satu lokasi dengan pendampingan trainer.']] as [$nama, $harga, $isi])
        <article class="rounded-2xl bg-black-88 p-6">
            <h3 class="text-2xl font-bold">{{ $nama }}</h3>
            <p class="mt-1 font-semibold text-fit-red">{{ $harga }}</p>
            <p class="mt-3 text-gray-soft">{{ $isi }}</p>
            <a href="/blade/booking" class="mt-5 inline-block rounded-full bg-fit-red px-5 py-2 text-sm font-semibold">Booking</a>
        </article>
    @endforeach
</section>
