export const KEY = "firicon-theme";
export const DARK = "(prefers-color-scheme: dark)";

/** Runs in <head>, before the first paint, so a saved theme never flashes. */
export const THEME_SCRIPT = `(function(){var m="system";try{m=localStorage.getItem("${KEY}")||m}catch(e){}if(m!=="light"&&m!=="dark")m="system";var t=m==="system"?(matchMedia("${DARK}").matches?"dark":"light"):m;var d=document.documentElement;d.dataset.mode=m;d.dataset.theme=t})()`;
