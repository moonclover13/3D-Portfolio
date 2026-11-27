<template>
  <div v-if="project" class="relative isolate min-h-screen text-zinc-700 font-aspekta">
    <!-- Same light grey gradient as the homepage 3D scene -->
    <div class="page-bg" aria-hidden="true"></div>
    <SiteHeader />

    <main class="max-w-5xl mx-auto px-5 md:px-8 pb-20">
      <!-- Title -->
      <section class="pt-8 md:pt-12 pb-8">
        <NuxtLink
          to="/work"
          class="inline-flex items-center gap-1 mb-6 text-sm text-zinc-600 hover:text-zinc-900 transition"
        >
          <Icon name="material-symbols:arrow-left-alt" class="text-lg" />
          All work
        </NuxtLink>
        <div class="flex flex-wrap gap-2 mb-5">
          <span
            v-for="(tag, i) in project.tags"
            :key="tag"
            class="px-3 py-1 rounded-md font-sans font-medium text-xs md:text-sm"
            :class="
              i % 2 === 0
                ? 'bg-blue-100 text-blue-900'
                : 'bg-emerald-100 text-emerald-900'
            "
          >
            {{ tag }}
          </span>
        </div>
        <h1
          class="text-3xl md:text-5xl font-extrabold text-zinc-800 leading-tight"
        >
          {{ project.title }}
        </h1>
        <p
          v-if="project.subtitle"
          class="mt-3 text-lg md:text-xl text-zinc-600"
        >
          {{ project.subtitle }}
        </p>
        <p v-if="project.studio" class="mt-2 text-sm text-zinc-8000">
          Created at {{ project.studio }}
        </p>
      </section>

      <!-- Hero media -->
      <div
        class="w-full aspect-video rounded-lg overflow-hidden bg-zinc-900 shadow-lg"
        :style="project.video || project.poster ? {} : { background: project.gradient }"
      >
        <img
          v-if="!project.video && project.poster"
          class="w-full h-full object-contain"
          :src="project.poster"
          :alt="project.title"
        />
        <video
          v-if="project.video"
          class="w-full h-full object-cover"
          :src="project.video"
          :poster="project.poster"
          muted
          autoplay
          loop
          playsinline
          controls
        ></video>
      </div>

      <!-- Facts + overview -->
      <section class="grid md:grid-cols-[1fr_2fr] gap-10 mt-12">
        <dl class="flex flex-col gap-6 text-sm">
          <div v-if="project.year">
            <dt class="label">Year</dt>
            <dd class="text-zinc-800">{{ project.year }}</dd>
          </div>
          <div v-if="project.role?.length">
            <dt class="label">My role</dt>
            <dd v-for="r in project.role" :key="r" class="text-zinc-800">
              {{ r }}
            </dd>
          </div>
          <div v-if="project.tools?.length">
            <dt class="label">Tools</dt>
            <dd class="text-zinc-800">{{ project.tools.join(" · ") }}</dd>
          </div>
          <div v-if="project.collaborators?.length">
            <dt class="label">With</dt>
            <dd
              v-for="c in project.collaborators"
              :key="c"
              class="text-zinc-800"
            >
              {{ c }}
            </dd>
          </div>
        </dl>

        <div class="flex flex-col gap-4 text-base md:text-lg leading-relaxed text-zinc-700">
          <p v-for="(para, i) in project.overview ?? [project.description]" :key="i">
            {{ para }}
          </p>
        </div>
      </section>

      <!-- Story sections -->
      <section
        v-for="section in project.sections"
        :key="section.heading"
        class="grid md:grid-cols-[1fr_2fr] gap-4 md:gap-10 mt-14 pt-10 border-t border-zinc-400/50"
      >
        <h2 class="text-xl md:text-2xl font-bold text-zinc-800">
          {{ section.heading }}
        </h2>
        <div class="flex flex-col gap-4 leading-relaxed text-zinc-700">
          <p v-for="(para, i) in section.body" :key="i">{{ para }}</p>
        </div>
      </section>

      <!-- Gallery -->
      <section
        v-if="project.gallery?.length"
        class="mt-14 pt-10 border-t border-zinc-400/50"
      >
        <h2 class="text-xl md:text-2xl font-bold text-zinc-800 mb-6">
          Process & stills
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <figure
            v-for="item in project.gallery"
            :key="item.src"
            :class="item.wide ? 'md:col-span-2' : ''"
          >
            <video
              v-if="item.type === 'video'"
              class="w-full rounded-md bg-zinc-200 shadow-sm"
              :src="item.src"
              muted
              autoplay
              loop
              playsinline
            ></video>
            <img
              v-else
              class="w-full rounded-md bg-zinc-200 shadow-sm"
              :src="item.src"
              :alt="item.caption ?? project.title"
              loading="lazy"
            />
            <figcaption
              v-if="item.caption"
              class="mt-2 text-sm text-zinc-8000"
            >
              {{ item.caption }}
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- External links -->
      <section
        v-if="project.links?.length"
        class="mt-14 pt-10 border-t border-zinc-400/50 flex flex-wrap gap-3"
      >
        <a
          v-for="link in project.links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-1 px-4 py-2 rounded-md border border-zinc-700 text-sm text-zinc-800 hover:bg-zinc-800 hover:text-white transition"
        >
          {{ link.label }}
          <Icon name="material-symbols:arrow-outward" class="text-base" />
        </a>
      </section>

      <!-- Previous / next -->
      <nav
        class="mt-16 pt-8 border-t border-zinc-400/50 grid grid-cols-2 gap-4 text-sm"
      >
        <NuxtLink
          v-if="prev"
          :to="`/work/${prev.slug}`"
          class="group flex flex-col items-start"
        >
          <span class="label">Previous</span>
          <span class="text-zinc-800 group-hover:text-zinc-500 font-bold">
            ← {{ prev.title }}
          </span>
        </NuxtLink>
        <span v-else></span>
        <NuxtLink
          v-if="next"
          :to="`/work/${next.slug}`"
          class="group flex flex-col items-end text-right"
        >
          <span class="label">Next</span>
          <span class="text-zinc-800 group-hover:text-zinc-500 font-bold">
            {{ next.title }} →
          </span>
        </NuxtLink>
      </nav>
    </main>

    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { projects, getProject } from "~/data/projects";

// Own full-page layout: no 3D scene, normal scrolling, fast to load.
definePageMeta({ layout: false });

const route = useRoute();

const project = computed(() => getProject(String(route.params.slug)));

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
}

const index = computed(() =>
  projects.findIndex((p) => p.slug === project.value?.slug)
);
const prev = computed(() => (index.value > 0 ? projects[index.value - 1] : null));
const next = computed(() =>
  index.value < projects.length - 1 ? projects[index.value + 1] : null
);

useHead(() => ({
  title: `${project.value?.title} | Mufliha Rihadini`,
  meta: [
    { name: "description", content: project.value?.description },
    { property: "og:title", content: project.value?.title },
    { property: "og:description", content: project.value?.description },
    ...(project.value?.poster
      ? [{ property: "og:image", content: `https://mufliha.design${project.value.poster}` }]
      : []),
  ],
}));
</script>

<style scoped>
.page-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: radial-gradient(circle at 50% 40%, #ffffff 0%, #e4e4e7 55%, #a1a1aa 120%);
}
.label {
  display: block;
  margin-bottom: 0.35rem;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(82 82 91); /* zinc-600 */
}
</style>
