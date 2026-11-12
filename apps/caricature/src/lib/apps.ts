/** Identidad única de la instalación: un solo negocio por kiosco. */
export const APP = {
  id: "app-1",
  label: "Aitana | XII",
  logoSrc: "/logo.png",
} as const;

export type AppId = (typeof APP)["id"];
