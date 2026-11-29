// La Portada para Windows: la misma app web dentro de una ventana de Electron.
// webSecurity desactivado solo para poder leer los RSS de otros dominios (como hace la APK).
const {app,BrowserWindow,shell}=require('electron');
const path=require('path');

function crear(){
  const w=new BrowserWindow({
    width:1280,height:900,title:'La Portada',autoHideMenuBar:true,backgroundColor:'#ffffff',
    webPreferences:{webSecurity:false,contextIsolation:true,sandbox:true}
  });
  // los enlaces a los medios se abren en el navegador de Windows
  w.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/.test(url))shell.openExternal(url);return {action:'deny'}});
  w.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('file:')){e.preventDefault();if(/^https?:/.test(url))shell.openExternal(url)}});
  w.loadFile(path.join(__dirname,'www','index.html'));
}
app.whenReady().then(crear);
app.on('window-all-closed',()=>app.quit());
