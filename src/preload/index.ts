import { contextBridge, ipcRenderer } from "electron";
import { HEALTH_CHANNEL } from "../shared/ipc-channels";
import type { DesktopAPI } from "../shared/types";
const api: DesktopAPI = { health: () => ipcRenderer.invoke(HEALTH_CHANNEL) };
contextBridge.exposeInMainWorld("desktop", api);
