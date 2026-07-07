<script setup>
import { ref } from "vue";
import { useNuiEvent } from "@composables/useNuiEvent";

// Imagens entregues em runtime (dropadas em dist/images/, padrão do hud) — não
// são empacotadas pelo Vite. `BASE_URL` resolve nos dois ambientes: dev = "/"
// (Vite serve public/ na raiz → /images/), prod = "./" (relativo ao script).
const acceptImage = `${import.meta.env.BASE_URL}images/accept.webp`;
const rejectImage = `${import.meta.env.BASE_URL}images/reject.webp`;

const display = ref(false);
const type = ref("accept");
const name = ref("");

useNuiEvent("Accept", (payload) => {
  type.value = "accept";
  name.value = payload;
  display.value = true;
  setTimeout(() => {
    display.value = false;
  }, 6500);
});

useNuiEvent("Reject", (payload) => {
  type.value = "reject";
  name.value = payload;
  display.value = true;
  setTimeout(() => {
    display.value = false;
  }, 5000);
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <Transition name="fade">
      <div
        v-if="display"
        :class="[
          'absolute -z-[1] top-0 left-0 size-full bg-gradient-radial',
          type === 'accept'
            ? 'from-transparent to-red-300'
            : 'from-black/15 to-black/80',
        ]"
      ></div>
    </Transition>

    <Transition name="zoom">
      <div
        v-if="display && type === 'accept'"
        class="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-red-500 flex flex-col items-center justify-center text-center"
      >
        <img
          :src="acceptImage"
          class="size-40 object-contain object-center mb-4"
        />
        <h1 class="text-5xl">
          Vocês e
          <span class="font-bold bg-red-500 text-white px-3 rounded">{{
            name
          }}</span>
          irão se casar!
        </h1>
        <p class="text-3xl mt-4 italic opacity-50">O pedido foi aceito!</p>
      </div>
    </Transition>

    <Transition name="zoom">
      <div
        v-if="display && type === 'reject'"
        class="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-white/80 flex flex-col items-center justify-center text-center"
      >
        <img :src="rejectImage" class="size-40 object-contain object-center" />
        <h1 class="text-5xl font-bold drop-shadow-light">Sinto muito!</h1>
        <p class="text-3xl italic opacity-50 drop-shadow-light">
          {{ name }} rejeitou o pedido!
        </p>
      </div>
    </Transition>

    <Transition name="fade">
      <Success v-if="display && type === 'accept'" />
    </Transition>
  </div>
</template>
