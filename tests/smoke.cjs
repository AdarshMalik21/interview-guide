const { app } = require("electron");
setTimeout(() => {
  console.error("Startup timed out");
  app.exit(1);
}, 20000);
app.once("browser-window-created", (_, win) => {
  win.webContents.once("did-finish-load", async () => {
    try {
      const result = await win.webContents.executeJavaScript(`(async()=>{
if(typeof require!=='undefined'||(await window.desktop.health()).status!=='ok') throw Error('Bridge failed')
const buttons=[...document.querySelectorAll('button')]
if(buttons.length!==4) throw Error('Missing navigation')
for(const button of buttons){
button.click()
await new Promise(resolve=>setTimeout(resolve,50))
if(document.querySelector('h1').textContent!==button.textContent) throw Error('Navigation failed')
}
return document.querySelector('[role=status]').textContent
})()`);
      console.log(result);
      app.exit(result === "Desktop connected" ? 0 : 1);
    } catch (error) {
      console.error(error);
      app.exit(1);
    }
  });
});
require("../out/main/index.js");
