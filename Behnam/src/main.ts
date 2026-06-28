import "./assets/main.css";
import "vue-toastification/dist/index.css";
import "@/assets/fonts/index.scss";
import "cropperjs/dist/cropper.css";
import App from "./App.vue";

import i18n from "@/plugins/i18n";
import { createApp } from "vue";
import { piniaInstance } from "@/config/global";
import ToastService from "primevue/toastservice";
import Toast from "vue-toastification";
import PrimeVue from "primevue/config";
import lara from "@primeuix/themes/lara";
import initApp from "@/plugins/initApp";
import FontAwesomeIcon from "@/composables/useFontAwesomeIcon";
import router from "./router";
import axios from "@/plugins/axios";
import Tooltip from "primevue/tooltip";
import KeyFilter from "primevue/keyfilter";
import VueCropper from "vue-cropperjs";
import VueDatePicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import Ripple from "primevue/ripple";
import { definePreset } from "@primeuix/themes";

const MyPreset = definePreset(lara, {
  semantic: {
    colorScheme: {
      light: {
        primary: {
          color: "var(--color-primary)",
          hoverColor: "var(--color-secondary)",
        },
      },
    },
  },
});

export const app = createApp(App);
app.directive("tooltip", Tooltip);
app.directive("keyfilter", KeyFilter);
app.use(PrimeVue, {
  ripple: true,
  theme: {
    preset: MyPreset,
    options: {
      darkModeSelector: true,
      cssLayer: false,
    },
  },
});
app.directive("ripple", Ripple);
app.component("FaIcon", FontAwesomeIcon);
app.component("VueCropper", VueCropper);
app.component("VueDatePicker", VueDatePicker);

app.use(piniaInstance);
app.use(router);
app.use(ToastService);
app.use(Toast);
app.use(axios, { router });
app.use(initApp, { router });
app.use(i18n);
app.use(PrimeVue);

app.mount("#app");
