<template>
  <!-- Header for the full pages (/work and the project pages).
       The homepage keeps its own navbar in layouts/default.vue. -->
  <header
    class="sticky top-0 z-50 bg-black/70 backdrop-blur-md shadow-md font-aspekta"
  >
    <div
      class="max-w-6xl mx-auto px-5 md:px-8 py-3 flex items-center justify-between gap-4"
    >
      <button
        class="text-2xl font-bold text-white hover:text-gray-300 transition hidden sm:block"
        @click="goSection(0)"
      >
        Mufliha
      </button>
      <nav class="flex gap-5 md:gap-6 text-sm font-medium text-white">
        <button class="hover:text-gray-300 transition" @click="goSection(0)">Home</button>
        <button class="hover:text-gray-300 transition" @click="goSection(1)">About</button>
        <button class="hover:text-gray-300 transition" @click="goSection(2)">Experience</button>
        <NuxtLink
          to="/work"
          class="hover:text-gray-300 transition"
          :class="route.path.startsWith('/work') ? 'underline underline-offset-8 decoration-2' : ''"
        >
          Work
        </NuxtLink>
        <button class="hover:text-gray-300 transition" @click="goSection(4)">Contact</button>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useSceneStore } from "~/stores/sceneStore";

const route = useRoute();
const sceneStore = useSceneStore();

// Homepage sections: 0 Home, 1 About, 2 Experience, 4 Contact.
// The 3D scene starts at whichever section is set here.
function goSection(index: number) {
  sceneStore.currentSection = index;
  navigateTo("/");
}
</script>
