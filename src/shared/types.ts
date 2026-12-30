export interface Health {
  status: "ok";
}
export interface DesktopAPI {
  health: () => Promise<Health>;
}
