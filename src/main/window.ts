import { BrowserWindow } from "electron";
import { join } from "node:path";
import { APP_NAME } from "../shared/constants";
export function createWindow() {
  const win = new BrowserWindow({
    title: APP_NAME,
    width: 1080,
    height: 720,
    minWidth: 720,
    minHeight: 480,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (event) => event.preventDefault());
  win.webContents.session.setPermissionRequestHandler(
    (_contents, _permission, respond) => respond(false),
  );
  return win;
}
