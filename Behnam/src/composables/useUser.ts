import { computed, ref } from "vue";

function updateUserFromStorage() {
  const raw = localStorage.getItem("user");
  $user.value = raw ? JSON.parse(raw) : null;
  $token.value = localStorage.getItem("access_token");
}

// const raw = localStorage.getItem("user");
// const $user = ref<any>(raw ? JSON.parse(raw) : null);

const $token = ref(localStorage.getItem("access_token"));
const $user = ref(<any>{
  type: "",
  id: "",
});
$user.value.type = localStorage.getItem("userType");
$user.value.id = localStorage.getItem("userId");

const $isTypeAdmin = computed(() => $user.value.type === "ADMIN");
const $isTypeOwner = computed(() => $user.value.type === "OWNER");

export function useUser() {
  return {
    $user,
    $token,
    $isTypeAdmin,
    $isTypeOwner,
    updateUserFromStorage,
  };
}
