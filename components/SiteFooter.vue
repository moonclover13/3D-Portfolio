<template>
  <footer class="border-t border-zinc-400/50 font-aspekta">
    <div
      class="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row gap-3 md:justify-between text-xs text-zinc-600 leading-relaxed"
    >
      <p class="max-w-xl">
        All images © {{ year }} Mufliha Rihadini and respective clients and
        collaborators. Not to be reused, reproduced or used for AI training
        without written permission.
      </p>
      <a href="mailto:contact@mufliha.design" class="text-zinc-700 hover:text-zinc-900 underline underline-offset-4 transition shrink-0">
        Licensing enquiries: contact@mufliha.design
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>
