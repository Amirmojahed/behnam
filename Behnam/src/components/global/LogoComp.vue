<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const face = ref<HTMLElement | null>(null);
const pupils = ref<NodeListOf<HTMLElement> | null>(null);
const { locale } = useI18n();

const handleMouseMove = (e: MouseEvent) => {
  if (!face.value || !pupils.value) return;

  const rect = face.value.getBoundingClientRect();
  const faceCenterX = rect.left + rect.width / 2;
  const faceCenterY = rect.top + rect.height / 2;

  // Mouse ni direction calculate karo
  const deltaX = e.clientX - faceCenterX;
  const deltaY = e.clientY - faceCenterY;

  // Angle calculate karo
  const angle = Math.atan2(deltaY, deltaX);

  // Fixed distance ma move karo (direction ma)
  const distance = 2; // Pixels
  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance;

  pupils.value.forEach((pupil) => {
    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
};

const handleMouseLeave = () => {
  if (!pupils.value) return;

  pupils.value.forEach((pupil) => {
    pupil.style.transform = "translate(0, 0)";
  });
};

onMounted(() => {
  if (!face.value) return;
  pupils.value = face.value.querySelectorAll(".logo-comp__bot--eye-internal");

  document.addEventListener("mousemove", handleMouseMove);
  face.value.addEventListener("mouseleave", handleMouseLeave);
});

onUnmounted(() => {
  document.removeEventListener("mousemove", handleMouseMove);
});
</script>

<template>
  <router-link
    class="logo-comp w-full px-4 h-15 flex justify-between gap-4 items-center text-3xl font-bold backdrop-blur-lg bg-linear-to-r from-primary/40 to-secondary/40 rounded-2xl"
    to="/"
  >
    <div v-if="locale === 'fa'" class="logo-comp__brand flex relative">
      <span
        class="logo-part part1 h-3 w-3 rounded-full self-end bg-radial-[at_25%_25%] from-primary/10 to-primary to-75%"
      />
      <span
        class="logo-part-1 part2 h-1 w-3 bg-radial-[at_25%_25%] from-primary/50 to-primary rounded-r-full self-end ms-[-6px]"
      />
      <span
        class="logo-part-2 part3 h-[10px] w-1 bg-radial-[at_25%_25%] from-primary/50 to-primary rounded-full self-end"
      />
      <span
        class="logo-part-3 part4 h-1 w-2 bg-radial-[at_25%_25%] from-primary/50 to-primary self-end"
      />
      <span
        class="logo-part-4 part5 h-5 w-1 bg-radial-[at_25%_25%] from-primary/50 to-primary rounded-t-xl self-start"
      />
      <span
        class="logo-part-5 part6 h-3 w-3 bg-radial-[at_25%_25%] from-primary/50 to-primary rounded-full self-end ms-1"
      />
      <span
        class="logo-part-6 part7 h-1 w-8 bg-radial-[at_25%_25%] from-primary/50 to-primary self-end -ms-2 rounded-l-xl"
      />
      <span
        class="logo-part-7 part8 absolute h-1 w-4 bg-radial-[at_25%_25%] from-primary/50 to-primary rounded-xl -bottom-2 self-end ms-1"
      />
      <span
        class="logo-part-8 part9 absolute h-1 w-1 bg-radial-[at_25%_25%] from-primary/50 to-primary rounded-full -bottom-2 self-end ms-6"
      />
    </div>
    <div v-else class="text-xl shadow">MEBAW</div>
    <div
      ref="face"
      class="logo-comp__bot relative h-10 w-10 bg-gradiant-primary rounded-full cursor-pointer"
    >
      <span
        class="logo-comp__bot--eye h-3 w-3 bg-white-200 absolute rounded-full top-2 right-2"
      >
        <span
          class="logo-comp__bot--eye-internal h-2 w-2 bg-black-800 absolute left-[1px] bottom-[1px] rounded-full"
        />
      </span>
      <span
        class="logo-comp__bot--eye h-3 w-3 bg-white-200 absolute rounded-full top-2 left-2"
      >
        <span
          class="logo-comp__bot--eye-internal h-2 w-2 bg-black-800 absolute left-[1px] bottom-[1px] rounded-full"
        />
      </span>
      <span
        class="h-[3px] w-6 bg-white-200 absolute bottom-[10px] left-2 rounded-xl"
      />
    </div>
  </router-link>
</template>
<style scoped>
.logo-part {
  animation: partShake 30s infinite;
}

@keyframes partShake {
  0%,
  60% {
    transform: translateY(0);
  }
  70% {
    transform: translate(-14px, -7px);
  }
  80% {
    transform: translate(-25px, -19px);
  }
  90% {
    transform: translate(-68px, 0px);
  }
}
</style>
<style lang="scss" scoped>
.logo-comp {
  animation: color-change 15s infinite;
}

@keyframes color-change {
  0% {
    color: var(--color-primary);
  }
  50% {
    color: var(--color-info);
  }
  100% {
    color: var(--color-secondary);
  }
}

.logo-comp__bot--eye-internal {
  animation: color-eye 7s infinite;
}

@keyframes color-eye {
  0% {
    background: transparent;
  }
  10% {
    background: var(--color-black-800);
  }
  25% {
    background: var(--color-black-800);
  }
  50% {
    background: var(--color-black-800);
  }
  100% {
    background: var(--color-black-800);
  }
}
</style>
