/** Identidad única de la instalación: un solo negocio por kiosco. */
export const APP = {
  id: "app-1",
  label: "ASUS Business",
  logoSrc: "/logo.png",
} as const;

export type AppId = (typeof APP)["id"];
