@extends('layouts.app')
@section('title', 'Login Admin')
@section('admin')
<form onsubmit="return false" class="mx-auto mt-24 grid max-w-sm gap-4 rounded-2xl bg-black-88 p-8">
    <h1 class="text-2xl font-bold">Login Admin</h1>
    <label>Username<input name="username" class="mt-1 w-full rounded-lg bg-black p-3"></label>
    <label>Password<input type="password" name="password" class="mt-1 w-full rounded-lg bg-black p-3"></label>
    <button type="button" class="rounded-full bg-fit-red p-3 font-semibold">Masuk</button>
</form>
@endsection
