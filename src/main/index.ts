import { join } from "node:path";
import { app, BrowserWindow, ipcMain } from "electron";
import { createWindow } from "./window";
import { health } from "./ipc/health";
import { HEALTH_CHANNEL } from "../shared/ipc-channels";
let window: BrowserWindow | null = null;
async function openWindow() {
  const current = createWindow();
  window = current;
  current.once("closed", () => {
    if (window === current) window = null;
  });
  const url = !app.isPackaged && process.env.ELECTRON_RENDERER_URL;
  if (url) await current.loadURL(url);
  else await current.loadFile(join(__dirname, "../renderer/index.html"));
}
function fail(error: unknown) {
  console.error(error);
  app.exit(1);
}
app
  .whenReady()
  .then(async () => {
    ipcMain.handle(HEALTH_CHANNEL, (event) =>
      health(
        !!window &&
          event.sender === window.webContents &&
          event.senderFrame === event.sender.mainFrame,
      ),
    );
    app.on("activate", () => {
      if (!window) openWindow().catch(fail);
    });
    await openWindow();
  })
  .catch(fail);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
