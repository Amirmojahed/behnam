export const appHeight = (description: any, number: number) => {
  // for IOS devices that can not optimize 100vh
  const doc = document.documentElement;
  doc.style.setProperty("--app-height", `${window.innerHeight}px`);
  return doc;
};
export const limitCharacters = (txt: any, num: number) => {
  if (txt && txt.length > num) {
    return txt.substring(0, num) + "...";
  } else {
    return txt;
  }
};
export const formatDate = (value: string) => {
  if (value) {
    return value.slice(0, 10);
  } else {
    return value;
  }
};
export const formatDateYMD = (value: string) => {
  if (value) {
    let val = value.slice(0, 10);
    val = val.split("-").reverse().join("/");
    return val;
  } else {
    return value;
  }
};
export const splitIconName = (icon: string | any) => {
  return icon.split("/");
};
export const separateByComma = (num: string) => {
  if (num) {
    return removeNumberComma(num).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
  }
  return "0";
};
export const removeNumberComma = (num: any) => {
  if (num) {
    return num.toString().replaceAll("..", ".").replaceAll(",", "");
  }

  return "0";
};
