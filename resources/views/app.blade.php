<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="{{ ($page['props']['seo']['design_template'] ?? 'design_a') === 'design_b' ? 'light' : 'dark' }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        @php
            $seo = $page['props']['seo'] ?? [];
            $title = $seo['title'] ?? config('app.name', 'Portfolio');
            $description = $seo['description'] ?? '';
            $ogImage = $seo['og_image'] ?? null;
            $favicon = $seo['favicon'] ?? null;
            $accent = $seo['accent_color'] ?? '#C5F467';
            $accentFg = $seo['accent_fg'] ?? '#101114';
            $designTemplate = $seo['design_template'] ?? 'design_a';
            $isLightDesign = $designTemplate === 'design_b';
            $canonicalUrl = url()->current();
        @endphp

        <title inertia>{{ $title }}</title>
        @if($description)
            <meta name="description" content="{{ $description }}">
        @endif

        <link rel="canonical" href="{{ $canonicalUrl }}">

        @if($favicon)
            <link rel="icon" href="{{ asset($favicon) }}">
        @endif

        <meta property="og:type" content="website">
        <meta property="og:url" content="{{ $canonicalUrl }}">
        <meta property="og:title" content="{{ $title }}">
        @if($description)
            <meta property="og:description" content="{{ $description }}">
        @endif
        @if($ogImage)
            <meta property="og:image" content="{{ asset($ogImage) }}">
            <meta name="twitter:image" content="{{ asset($ogImage) }}">
        @endif
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="{{ $title }}">
        @if($description)
            <meta name="twitter:description" content="{{ $description }}">
        @endif
        <meta name="theme-color" content="{{ $isLightDesign ? '#FFFFFF' : '#101114' }}">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=PT+Serif:ital,wght@0,700;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Public+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

        <style>
            :root {
                --accent: {{ $accent }};
                --accent-fg: {{ $accentFg }};
            }
        </style>

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="{{ $isLightDesign ? 'bg-white text-[#1A1A1A]' : 'bg-[#101114] text-white' }} antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-fg)]">
        @inertia
    </body>
</html>
