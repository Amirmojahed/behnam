export enum ThemeType {
  Light = "light",
  Dark = "dark",
  System = "system",
}

export const useThemeChanger = (value: ThemeType) => {
  localStorage.setItem("theme", value);

  switch (value) {
    case ThemeType.Light:
      document.documentElement.classList.remove("dark");
      break;
    case ThemeType.Dark:
      document.documentElement.classList.add("dark");
      break;
    case ThemeType.System:
      localStorage.removeItem("theme");
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      break;
  }
};
