<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title') | Go Work Out Kediri</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap" rel="stylesheet">
    @vite('resources/css/app.css')
</head>
<body class="bg-black font-sans text-neutral-100">
    @hasSection('admin')
        @yield('admin')
    @else
        @include('partials.navbar')
        <main>@yield('content')</main>
        @include('partials.footer')
    @endif
</body>
</html>
