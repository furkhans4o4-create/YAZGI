const {app,BrowserWindow,ipcMain,screen,session}=require('electron');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const base=app.isPackaged?path.dirname(process.execPath):__dirname;
const profile=path.join(base,'YAZGI-data');
fs.mkdirSync(profile,{recursive:true});
app.setPath('userData',profile);
app.setPath('sessionData',profile);
app.setPath('crashDumps',profile);
app.setAppLogsPath(path.join(profile,'logs'));
const file=path.join(__dirname,'index.html');
const valid=event=>event.senderFrame===event.sender.mainFrame&&event.senderFrame.url===pathToFileURL(file).href;
if(!app.requestSingleInstanceLock())app.quit();
app.on('second-instance',()=>BrowserWindow.getAllWindows()[0]?.focus());
app.whenReady().then(()=>{
 const win=new BrowserWindow({
  title:'YAZGI',width:1440,height:900,minWidth:960,minHeight:600,
  autoHideMenuBar:true,backgroundColor:'#101c2d',show:false,
  webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true}
 });
 win.removeMenu();
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.webContents.on('will-navigate',event=>event.preventDefault());
 session.defaultSession.setPermissionRequestHandler((_,__,respond)=>respond(false));
 session.defaultSession.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*']},(_,cb)=>cb({cancel:true}));
 ipcMain.on('view',(event,full,size)=>{
  if(!valid(event))return;
  if(full==='toggle')full=!win.isFullScreen();
  win.setFullScreen(!!full);
  if(full)return;
  if(!['1280x720','1600x900','1920x1080','2560x1440'].includes(size))size='1440x900';
  const [w,h]=size.split('x').map(Number);
  const area=screen.getDisplayMatching(win.getBounds()).workAreaSize;
  win.setSize(Math.min(w,area.width),Math.min(h,area.height));win.center();
 });
 const achievements=require('./achievements.cjs');
 ipcMain.on('achievement',(event,id)=>{if(valid(event))achievements.unlock(id);});
 win.once('ready-to-show',()=>win.show());
 win.loadFile(file);
});
app.on('window-all-closed',()=>app.quit());
