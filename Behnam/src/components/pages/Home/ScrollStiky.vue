<script lang="ts" setup>
import { inject, onMounted, onUnmounted, ref, type Ref } from "vue";
import useWindowResize from "@/composables/useResizeMethods.ts";
import bgImage from "@/assets/home/bg.png";

interface ProjectItem {
  nameKey: string;
  imageMobile: string;
  imageDesktop: string;
}

defineProps<{
  data: ProjectItem[];
}>();

const contentLayout = inject("scrollLayout") as Ref<HTMLElement | null>;
const mobileImages = ref<HTMLElement[]>([]);
const desktopImages = ref<HTMLElement[]>([]);
const { isMdDown } = useWindowResize(() => {});

let pageHeight = 0;

function handleScroll() {
  if (!contentLayout.value) return;
  const scrollY = contentLayout.value.scrollTop * 1.05;
  mobileImages.value.forEach((el, index) => {
    const start = index * pageHeight;
    const end = start + pageHeight;

    let translateY: number;

    if (scrollY <= start) {
      // before
      translateY = pageHeight;
    } else if (scrollY > start && scrollY < end) {
      // entering
      translateY = pageHeight - (scrollY - start);
    } else {
      // fixed
      translateY = 0;
    }

    el.style.transform = `translateY(${-translateY}px)`;
  });
  desktopImages.value.forEach((el, index) => {
    const start = index * pageHeight;
    const end = start + pageHeight;

    let translateY: number;

    if (scrollY <= start) {
      // before
      translateY = pageHeight;
    } else if (scrollY > start && scrollY < end) {
      // entering
      translateY = pageHeight - (scrollY - start);
    } else {
      // fixed
      translateY = 0;
    }

    el.style.transform = `translateY(${-translateY}px)`;
  });
}

onMounted(() => {
  // height
  pageHeight = contentLayout.value
    ? contentLayout.value.clientHeight
    : window.innerHeight;
  // amount primary all image
  mobileImages.value.forEach((el) => {
    el.style.transform = `translateY(-${pageHeight}px)`;
  });
  desktopImages.value.forEach((el) => {
    el.style.transform = `translateY(-${pageHeight}px)`;
  });
  contentLayout.value?.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  contentLayout.value?.removeEventListener("scroll", handleScroll);
});
</script>
<template>
  <div class="mockup-windows w-full h-full relative grid grid-cols-3 gap-8">
    <div
      :style="{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }"
      class="mockup-windows__mobile col-span-full md:col-span-1 h-[70vh] bg-white-200/50 sticky top-20 shadow-primary shadow-[0px_0px_10px_0px] origin-top rounded-b-2xl"
    >
      <div
        class="mockup-windows__mobile--header h-8 absolute right-0 left-0 -top-7 bg-white-200/80 p-4 rounded-t-xl shadow-primary shadow-[0px_0px_10px_0px]"
      />
      <img
        v-for="item in data"
        :key="item.nameKey"
        ref="mobileImages"
        :alt="item.nameKey"
        :src="item.imageMobile"
        class="mockup-windows__mobile--image w-full h-full absolute z-10 right-0 duration-300 rounded-b-xl"
      />
    </div>

    <div
      v-if="!isMdDown"
      :style="{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }"
      class="mockup-windows__desktop col-span-2 h-[70vh] bg-white-200/50 sticky p-4 top-25 rounded-b-xl shadow-primary shadow-[0px_0px_10px_0px]"
    >
      <div
        class="mockup-windows__desktop--header h-10 absolute right-0 left-0 -top-9 content-center bg-white-200/80 rounded-t-xl shadow-primary shadow-[0px_0px_10px_0px]"
      />
      <img
        v-for="item in data"
        :key="item.nameKey"
        ref="desktopImages"
        :alt="item.nameKey"
        :src="item.imageDesktop"
        class="mockup-windows__desktop--image w-full h-full absolute top-0 right-0 duration-300 rounded-b-xl"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.mockup-windows__desktop--header:before {
  content: "";
  aspect-ratio: 1;
  opacity: 0.8;
  border-radius: 100%;
  height: 1rem;
  display: block;
  box-shadow:
    -1em 0 green,
    -2.5em 0 yellow,
    -4em 0 red;
}

[dir="ltr"] .mockup-windows__desktop--header:before {
  content: "";
  aspect-ratio: 1;
  opacity: 0.8;
  border-radius: 100%;
  height: 1rem;
  display: block;
  box-shadow:
    1em 0 green,
    2.5em 0 yellow,
    4em 0 red;
}

[dir="rtl"] .mockup-windows__desktop,
.mockup-windows__mobile {
  transform: rotateZ(3deg) skewY(4deg);
}
[dir="ltr"] .mockup-windows__mobile,
.mockup-windows__desktop {
  transform: rotateZ(-3deg) skewY(-4deg);
}
.mockup-windows__mobile--header:before {
  content: "";
  aspect-ratio: 1;
  background: black;
  position: absolute;
  right: calc(50% - 0.5rem);
  top: 0.5rem;
  opacity: 0.5;
  border-radius: 100%;
  height: 1rem;
  display: block;
  z-index: 1;
}

.mockup-windows__mobile--header:after {
  content: "15:00";
  aspect-ratio: 1;
  position: absolute;
  left: 16px;
  font-family: "Inter", sans-serif;
  font-size: 12px;
  top: 10px;
  opacity: 0.5;
  height: 0.75rem;
  display: block;
  z-index: 1;
}
.mockup-windows__mobile:after {
  content: "";
  aspect-ratio: 1;
  background: black;
  position: absolute;
  right: calc(50% - 1.25rem);
  bottom: 0.5rem;
  opacity: 0.3;
  border-radius: 100%;
  height: 1.5rem;
  display: block;
}
</style>
