<template>
  <NuxtLink
    ref="root"
    :to="`/work/${project.slug}`"
    class="group flex flex-col rounded-lg overflow-hidden bg-zinc-700/80 hover:bg-zinc-700 backdrop-blur-md shadow-md hover:shadow-xl transition-all duration-300"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <div
      class="relative w-full aspect-[16/10] overflow-hidden bg-zinc-800"
      :style="project.poster || project.video ? {} : { background: project.gradient }"
    >
      <!-- Videos don't download until they're played: the poster shows first. -->
      <video
        v-if="project.video"
        ref="video"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        :src="project.video"
        :poster="project.poster"
        preload="none"
        muted
        loop
        playsinline
      ></video>
      <img
        v-else-if="project.poster"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        :src="project.poster"
        :alt="project.title"
        loading="lazy"
      />
      <div
        v-if="project.video"
        class="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-[10px] md:text-xs font-medium transition-opacity"
        :class="playing ? 'opacity-0' : 'opacity-100'"
      >
        <Icon name="mdi:play" class="text-sm" /> {{ hoverCapable ? "Hover to play" : "Preview" }}
      </div>
    </div>

    <div class="flex flex-col gap-2 p-4 flex-1">
      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="(tag, i) in project.tags.slice(0, 3)"
          :key="tag"
          class="px-2 py-0.5 rounded font-sans font-medium text-xs"
          :class="i % 2 === 0 ? 'bg-blue-950/60 text-blue-200/90' : 'bg-emerald-950/60 text-emerald-200/90'"
        >
          {{ tag }}
        </span>
        <span
          v-if="project.studio"
          class="px-2 py-0.5 rounded font-sans text-xs border border-zinc-500 text-zinc-300"
          :title="`Created at ${project.studio}`"
        >
          {{ project.studio }}
        </span>
      </div>
      <h3 class="text-zinc-100 font-bold text-base md:text-lg leading-snug mt-1">
        {{ project.title }}
      </h3>
      <p class="text-zinc-300 text-sm leading-relaxed">{{ project.description }}</p>
      <span
        class="mt-auto pt-2 flex items-center gap-1 text-sm text-zinc-200 group-hover:text-white"
      >
        View project
        <Icon
          name="material-symbols:arrow-right-alt"
          class="text-xl transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Project } from "~/data/projects";

defineProps<{ project: Project }>();

const root = ref<{ $el: HTMLElement } | null>(null);
const video = ref<HTMLVideoElement | null>(null);
const playing = ref(false);
const hoverCapable = ref(true);
let observer: IntersectionObserver | null = null;

function play() {
  if (!video.value) return;
  video.value.play().then(() => (playing.value = true)).catch(() => {});
}
function pause() {
  if (!video.value) return;
  video.value.pause();
  playing.value = false;
}

// Desktop: play on hover.
function onEnter() {
  if (hoverCapable.value) play();
}
function onLeave() {
  if (hoverCapable.value) pause();
}

// Phones/tablets (no hover): play only while the card is mostly on screen,
// so at most one or two videos run at a time.
onMounted(() => {
  hoverCapable.value = window.matchMedia("(hover: hover)").matches;
  if (hoverCapable.value || !video.value || !root.value) return;
  observer = new IntersectionObserver(
    ([entry]) => (entry.isIntersecting ? play() : pause()),
    { threshold: 0.7 }
  );
  observer.observe(root.value.$el);
});

onBeforeUnmount(() => observer?.disconnect());
</script>
