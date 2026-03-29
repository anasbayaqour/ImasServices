<template>
  <div class="orisa-layout">
    <Head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta http-equiv="x-ua-compatible" content="ie=edge" />
      <meta
        name="description"
        content="Orisa - Creative Agency and Portfolio template migrated into Laravel, Inertia, and Vue."
      />
      <link rel="shortcut icon" type="image/x-icon" href="/orisa/assets/imgs/template/logo/favicon.svg" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/carouselTicker.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/bootstrap.min.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/swiper-bundle.min.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/nice-select.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/font-awesome-pro.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/magnific-popup.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/odometer.css" />
      <link rel="stylesheet" href="/orisa/assets/css/vendors/spacing.css" />
      <link rel="stylesheet" href="/orisa/assets/css/main.css" />
    </Head>

    <slot />
  </div>
</template>

<script setup>
import { Head } from '@inertiajs/vue3';
</script>
