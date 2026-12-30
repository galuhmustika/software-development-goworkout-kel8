@extends('layouts.app')
@section('title', 'Booking')
@section('content')
<form onsubmit="return false" class="mx-auto grid max-w-xl gap-4 px-6 py-12 [&_input,&_select,&_textarea]:w-full [&_input,&_select,&_textarea]:rounded-lg [&_input,&_select,&_textarea]:bg-black-88 [&_input,&_select,&_textarea]:p-3">
    <h1 class="text-3xl font-bold">Booking Latihan</h1>
    <label>Program<select name="program"><option>Personal Home</option><option>Group Home</option></select></label>
    <label>Pelatih<select name="pelatih"><option>Ardian</option><option>Erika</option><option>Galuh</option><option>Vena</option></select></label>
    <label>Tanggal<input type="date" name="tanggal"></label>
    <label>Jam<select name="jam">@foreach (['07.00', '08.00', '09.00', '10.00', '11.00', '19.30'] as $jam)<option>{{ $jam }}</option>@endforeach</select></label>
    <label>Nama<input name="nama"></label>
    <label>Nomor WhatsApp<input type="tel" name="whatsapp"></label>
    <label>Jumlah peserta<input type="number" name="jumlah" min="1" value="1"></label>
    <label>Alamat latihan<textarea name="alamat" rows="3"></textarea></label>
    <label>Pembayaran<select name="pembayaran"><option>Cash</option><option>QRIS</option><option>Transfer BRI</option></select></label>
    <button type="button" class="rounded-full bg-fit-red p-3 font-semibold">Konfirmasi Booking</button>
</form>
@endsection
