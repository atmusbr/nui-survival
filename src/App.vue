<script setup>
import { ref, computed, onMounted } from "vue";
import { useNuiEvent } from "@composables/useNuiEvent";
import { theme } from "@stores/theme";
import registerTheme from "@utils/registerTheme";
import Splatter from "@icons/Splatter.vue";

const display = ref(false);
const title = ref("");
const description = ref("");
const button = ref(undefined);
const seconds = ref(0);

const time = computed(() => {
  if (seconds.value <= 0) return "00:00";
  const minutes = Math.floor(seconds.value / 60);
  const secs = seconds.value % 60;
  return `${minutes.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
});

useNuiEvent("Open", () => {
  display.value = true;
});

useNuiEvent("Update", ({ Title, Description, Seconds, Button }) => {
  title.value = Title;
  description.value = Description;
  seconds.value = Seconds;
  button.value = Button;
});

useNuiEvent("Close", () => {
  display.value = false;
});

onMounted(() => {
  registerTheme({
    main: {
      rgb: true,
      fromTo: true,
      hover: true,
      grayscaleCheck: true,
      default: "#5865f2",
    },
    mainText: { rgb: true, default: "#ffffff" },
  });
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <Transition name="fade">
      <div
        v-if="display"
        class="absolute z-0 top-0 left-0 size-full bg-default pointer-events-none"
      >
        <div class="opacity-50">
          <Splatter
            :class="[
              'absolute -bottom-[14.5rem] -right-[12rem] w-[50rem] h-[50rem] opacity-5',
              theme.grayscale ? 'text-white' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <Splatter
            :class="[
              'absolute -bottom-[12.5rem] -right-[5.75rem] w-[36rem] h-[35rem]',
              theme.grayscale ? 'text-white opacity-50' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
        </div>
      </div>
    </Transition>

    <Transition name="fade-down">
      <div
        v-if="display"
        class="relative flex flex-col items-center justify-end text-center pb-16 h-full"
      >
        <h2
          :class="[
            'font-extrabold text-xl',
            theme.grayscale ? 'text-white/50' : 'text-main',
          ]"
        >
          VOCÊ ESTÁ
        </h2>
        <h1
          class="relative text-6xl font-extrabold uppercase flex items-center"
        >
          <span>{{ title }}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 100"
            class="absolute top-1/2 -translate-y-1/2 -mt-3 mr-4 right-full w-56 aspect-[2/1]"
          >
            <polyline
              class="stroke-white/15"
              fill="none"
              stroke-width="3"
              stroke-linecap="round"
              points="2.4,58.7 70.8,58.7 76.1,46.2 81.1,58.7 89.9,58.7 93.8,66.5 102.8,22.7 110.6,78.7 115.3,58.7 126.4,58.7 134.4,54.7 142.4,58.7 197.8,58.7 "
            />
            <polyline
              :class="[
                'animate-heartbeat-reverse',
                theme.grayscale ? 'stroke-white' : 'stroke-main',
              ]"
              fill="none"
              stroke-width="3"
              stroke-linecap="round"
              points="2.4,58.7 70.8,58.7 76.1,46.2 81.1,58.7 89.9,58.7 93.8,66.5 102.8,22.7 110.6,78.7 115.3,58.7 126.4,58.7 134.4,54.7 142.4,58.7 197.8,58.7 "
            />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 100"
            class="absolute top-1/2 -translate-y-1/2 -mt-3 ml-4 left-full w-56 aspect-[2/1]"
          >
            <polyline
              class="stroke-white/15"
              fill="none"
              stroke-width="3"
              stroke-linecap="round"
              points="2.4,58.7 70.8,58.7 76.1,46.2 81.1,58.7 89.9,58.7 93.8,66.5 102.8,22.7 110.6,78.7 115.3,58.7 126.4,58.7 134.4,54.7 142.4,58.7 197.8,58.7 "
            />
            <polyline
              :class="[
                'animate-heartbeat',
                theme.grayscale ? 'stroke-white' : 'stroke-main',
              ]"
              fill="none"
              stroke-width="3"
              stroke-linecap="round"
              points="2.4,58.7 70.8,58.7 76.1,46.2 81.1,58.7 89.9,58.7 93.8,66.5 102.8,22.7 110.6,78.7 115.3,58.7 126.4,58.7 134.4,54.7 142.4,58.7 197.8,58.7 "
            />
          </svg>
        </h1>
        <p class="mt-2 text-white/50 uppercase tracking-widest">
          {{ description }}
        </p>
        <div
          v-if="seconds <= 0"
          :class="[
            'flex items-center font-medium mt-6 h-12 px-14 truncate rounded-md text-xl uppercase tracking-widest',
            theme.grayscale ? 'bg-white text-black' : 'bg-main text-mainText',
          ]"
        >
          {{ button || "Desistir" }}
        </div>
        <p
          v-if="seconds > 0"
          class="mt-4 text-white/50 text-6xl font-extrabold"
        >
          {{ time }}
        </p>
      </div>
    </Transition>
  </div>
</template>
