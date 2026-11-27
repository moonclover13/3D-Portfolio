<template>
  <div class="relative isolate min-h-screen text-zinc-700 font-aspekta">
    <!-- Same light grey gradient as the homepage 3D scene -->
    <div class="page-bg" aria-hidden="true"></div>
    <SiteHeader />

    <main class="max-w-6xl mx-auto px-5 md:px-8 pb-24">
      <!-- Intro -->
      <section class="pt-10 md:pt-16 pb-10">
        <h1 class="text-3xl md:text-5xl font-extrabold text-zinc-800">Work</h1>
        <p class="mt-3 max-w-2xl text-zinc-600 md:text-lg leading-relaxed">
          Immersive learning tools, 3D anatomy and pathology, and medical
          illustration for education and research.
        </p>
        <div class="mt-5 flex gap-3 text-sm">
          <a href="#projects" class="jump">Projects</a>
          <a href="#illustration" class="jump">Illustration</a>
        </div>
      </section>

      <!-- Projects -->
      <section id="projects" class="scroll-mt-20">
        <div class="flex items-baseline justify-between mb-5">
          <h2 class="text-xl md:text-2xl font-bold text-zinc-800">Projects</h2>
          <span class="text-sm text-zinc-8000">{{ projects.length }} case studies</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ProjectCard v-for="p in projects" :key="p.slug" :project="p" />
        </div>
      </section>

      <!-- Illustration -->
      <section id="illustration" class="scroll-mt-20 mt-20">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 class="text-xl md:text-2xl font-bold text-zinc-800">Illustration</h2>
            <p class="text-sm text-zinc-8000 mt-1">Click any image to view it full size.</p>
          </div>
          <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter illustrations">
            <button
              v-for="c in filters"
              :key="c"
              role="tab"
              :aria-selected="active === c"
              class="px-3 py-1.5 rounded-full text-sm border transition"
              :class="
                active === c
                  ? 'bg-zinc-800 text-white border-zinc-800'
                  : 'border-zinc-400 text-zinc-700 hover:border-zinc-700'
              "
              @click="active = c"
            >
              {{ c }}
              <span class="ml-1 opacity-60">{{ countFor(c) }}</span>
            </button>
          </div>
        </div>

        <!-- Masonry grid: keeps each image's own proportions -->
        <div class="columns-2 md:columns-3 gap-4">
          <button
            v-for="item in filtered"
            :key="item.src"
            class="group relative block w-full mb-4 break-inside-avoid rounded-md overflow-hidden bg-zinc-200 shadow-sm hover:shadow-md transition-shadow text-left"
            @click="open(item)"
          >
            <img
              :src="item.thumb"
              :alt="item.title"
              loading="lazy"
              class="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span
              v-if="item.studio"
              class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-white/85 text-[10px] md:text-[11px] font-medium"
            >
              {{ item.studio }}
            </span>
            <div
              class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-xs md:text-sm text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
            >
              {{ item.title }}
            </div>
          </button>
        </div>
      </section>
    </main>

    <SiteFooter />

    <!-- Lightbox -->
    <Transition name="fade">
      <div
        v-if="current"
        class="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex flex-col"
        role="dialog"
        aria-modal="true"
        :aria-label="current.title"
        @click.self="close"
      >
        <div class="flex justify-end p-3">
          <button class="lb-btn" aria-label="Close" @click="close">
            <Icon name="material-symbols:close-rounded" class="text-2xl" />
          </button>
        </div>

        <div class="flex-1 min-h-0 flex items-center gap-2 px-2 md:px-6" @click.self="close">
          <button class="lb-btn hidden md:flex" aria-label="Previous image" @click="step(-1)">
            <Icon name="material-symbols:chevron-left-rounded" class="text-3xl" />
          </button>
          <img
            :key="current.src"
            :src="current.src"
            :alt="current.title"
            class="flex-1 min-w-0 max-h-full object-contain"
          />
          <button class="lb-btn hidden md:flex" aria-label="Next image" @click="step(1)">
            <Icon name="material-symbols:chevron-right-rounded" class="text-3xl" />
          </button>
        </div>

        <div class="max-w-3xl w-full mx-auto px-5 py-4 md:py-6 text-sm">
          <div class="flex items-start justify-between gap-4">
            <div>
              <div v-if="current.series" class="text-[11px] uppercase tracking-widest text-zinc-500">
                {{ current.series }}
              </div>
              <div class="text-zinc-100 font-bold text-base md:text-lg">{{ current.title }}</div>
            </div>
            <div class="flex md:hidden gap-1 shrink-0">
              <button class="lb-btn" aria-label="Previous image" @click="step(-1)">
                <Icon name="material-symbols:chevron-left-rounded" class="text-2xl" />
              </button>
              <button class="lb-btn" aria-label="Next image" @click="step(1)">
                <Icon name="material-symbols:chevron-right-rounded" class="text-2xl" />
              </button>
            </div>
          </div>
          <p class="mt-2 text-zinc-300 leading-relaxed">{{ current.caption }}</p>
          <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-zinc-500">
            <span v-if="current.credit">{{ current.credit }}</span>
            <NuxtLink
              v-if="currentProject"
              :to="`/work/${currentProject.slug}`"
              class="text-zinc-200 underline underline-offset-4 hover:text-white"
            >
              See the {{ currentProject.title.split(" — ")[0] }} project →
            </NuxtLink>
            <span class="ml-auto">{{ index + 1 }} / {{ filtered.length }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { projects, getProject } from "~/data/projects";
import { illustrations, illustrationCategories } from "~/data/illustrations";
import type { Illustration } from "~/data/illustrations";

definePageMeta({ layout: false });

useHead({
  title: "Work | Mufliha Rihadini",
  meta: [
    {
      name: "description",
      content:
        "Projects and medical illustration by Mufliha Rihadini: VR and AR learning tools, 3D anatomy and pathology, and educational figures.",
    },
  ],
});

const filters = ["All", ...illustrationCategories] as const;
type Filter = (typeof filters)[number];
const active = ref<Filter>("All");

const filtered = computed(() =>
  active.value === "All" ? illustrations : illustrations.filter((i) => i.category === active.value)
);
const countFor = (c: Filter) =>
  c === "All" ? illustrations.length : illustrations.filter((i) => i.category === c).length;

// ---- lightbox ----
// shallowRef keeps the raw object so indexOf() finds it in the list
const current = shallowRef<Illustration | null>(null);
const index = computed(() => (current.value ? filtered.value.indexOf(current.value) : -1));
const currentProject = computed(() =>
  current.value?.project ? getProject(current.value.project) : undefined
);

function open(item: Illustration) {
  current.value = item;
}
function close() {
  current.value = null;
}
function step(dir: number) {
  const list = filtered.value;
  if (!list.length || index.value < 0) return;
  current.value = list[(index.value + dir + list.length) % list.length];
}

function onKey(e: KeyboardEvent) {
  if (!current.value) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
}

// Stop the page scrolling behind the lightbox.
watch(current, (v) => {
  if (import.meta.client) document.body.style.overflow = v ? "hidden" : "";
});

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  document.body.style.overflow = "";
});
</script>

<style scoped>
.jump {
  padding: 0.4rem 0.9rem;
  border: 1px solid rgb(161 161 170);
  border-radius: 9999px;
  color: rgb(63 63 70);
  transition: border-color 0.2s, background 0.2s;
}
.jump:hover {
  border-color: rgb(63 63 70);
  background: rgb(255 255 255 / 0.5);
}
.page-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: radial-gradient(circle at 50% 40%, #ffffff 0%, #e4e4e7 55%, #a1a1aa 120%);
}

.lb-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  color: rgb(228 228 231);
  background: rgb(39 39 42 / 0.7);
  transition: background 0.2s;
}
.lb-btn:hover {
  background: rgb(63 63 70);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
