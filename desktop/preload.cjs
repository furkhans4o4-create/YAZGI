const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{
 screen:(full,size)=>ipcRenderer.send('view',full,size),
 unlock:id=>ipcRenderer.send('achievement',id)
});
