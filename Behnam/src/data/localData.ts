import { computed } from "vue";

const homeImages: Record<string, string> = import.meta.glob(
  "@/assets/home/*.{png,jpg,jpeg,webp}",
  { eager: true, import: "default" },
);

function getHomeImage(filename: string): string {
  const match = Object.keys(homeImages).find((path) =>
    path.endsWith(`/${filename}`),
  );
  return match ? homeImages[match] : "";
}

export const social = computed(() => [
  { icon: "fas/phone", value: "Mobile", link: "tel:+989355565076" },
  {
    icon: "fab/github",
    value: "Github",
    link: "https://github.com/Amirmojahed",
  },
  {
    icon: "fab/linkedin",
    value: "Linkedin",
    link: "https://www.linkedin.com/in/behnam-amirmojahed-4776b2166/",
  },

  {
    icon: "fab/telegram",
    value: "Telegram",
    link: "https://t.me/behnamamirmojahed",
  },
  // {
  //   icon: "fab/instagram",
  //   value: "Instagram",
  //   link: "https://www.linkedin.com",
  // },
]);
export const project = computed(() => [
  {
    nameKey: "home.project.project2",
    imageMobile: getHomeImage("planner-mobile.png"),
    imageDesktop: getHomeImage("planner.png"),
  },
  {
    nameKey: "home.project.project1",
    imageMobile: getHomeImage("acardeon-mobile.png"),
    imageDesktop: getHomeImage("acardeon.png"),
  },
  {
    nameKey: "home.project.project8",
    imageMobile: getHomeImage("shayan-mobile.png"),
    imageDesktop: getHomeImage("shayan.png"),
  },
  {
    nameKey: "home.project.project3",
    imageMobile: getHomeImage("acardeon-panel-mobile.png"),
    imageDesktop: getHomeImage("acardeon-panel.png"),
  },
  {
    nameKey: "home.project.project9",
    imageMobile: getHomeImage("cm-mobile.png"),
    imageDesktop: getHomeImage("cm.png"),
  },
  {
    nameKey: "home.project.project4",
    imageMobile: getHomeImage("carenest-mobile.png"),
    imageDesktop: getHomeImage("carenest.png"),
  },
  {
    nameKey: "home.project.project5",
    imageMobile: getHomeImage("panel-mobile.png"),
    imageDesktop: getHomeImage("panel.png"),
  },
  {
    nameKey: "home.project.project6",
    imageMobile: getHomeImage("zard-mobile.png"),
    imageDesktop: getHomeImage("zard.png"),
  },
  {
    nameKey: "home.project.project7",
    imageMobile: getHomeImage("pomo-mobile.png"),
    imageDesktop: getHomeImage("pomo.png"),
  },
]);
export const career = computed(() => [
  {
    title: "Core syntax",
    items: [
      "Vue: Template (HTML-like) + Composition API (optional)",
      "React: JSX (JavaScript inside XML)",
    ],
  },
  {
    title: "Reactivityx",
    items: [
      "Vue: ref, reactive, computed, watch",
      "React: useState, useReducer, useMemo, useCallback",
    ],
  },
  {
    title: "Build tool (default)",
    items: ["Vue: Vite + create-vue", "React: Vite (now) / CRA (old)"],
  },
  {
    title: "UI library popular",
    items: ["Vue: Vuetify, Prime, Shadcn", "React: Material UI, Prime, Shadcn"],
  },
  {
    title: "HTTP + caching",
    items: ["Vue: Axios, Vue Query", "React: Axios, React Query, SWR"],
  },
  {
    title: "Form handling",
    items: ["Vue: Vee-Validate + yup", "React: React Hook Form + zod"],
  },
  {
    title: "Styling common",
    items: [
      "Vue: SCSS, Tailwind, CSS Modules",
      "React: Tailwind, CSS Modules, Styled Components",
    ],
  },
  {
    title: "i18n",
    items: ["Vue: Vue I18n", "React: react-i18next"],
  },
  {
    title: "SSR / Fullstack",
    items: ["Vue: Nuxt", "React: Next.js, Remix"],
  },
  {
    title: "Mobile",
    items: ["Vue: NativeScript Vue", "React: React Native, Expo"],
  },
  {
    title: "Tooling",
    items: ["ESLint, Prettier", "Git (branching, PR)"],
  },
]);
