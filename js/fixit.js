"use strict";
/* =============== FIX-IT TICKETS (s22 to s29) ===============
   Common "my computer is broken" complaints, each with a small Windows app on the ticket laptop:
   Outlook offline, a hijacked browser, a slow laptop, a full disk, a missing mapped drive,
   OneDrive not syncing, a password loop and an offline printer. Everything is fake and simulated.
   The ticket's state lives in device.vm.fx, so a fresh ticket session starts clean. */
var FX_TICKETS=["s22","s23","s24","s25","s26","s27","s28","s29"];
var FX_APPS={
  s22:[["fxoutlook","Outlook","O"]],s23:[["fxedge","Microsoft Edge","e"],["fxapps","Apps & features","A"]],s24:[["fxtask","Task Manager","T"]],
  s25:[["fxstore","Storage","S"]],s26:[["fxdrive","Network drives","N"]],s27:[["fxod","OneDrive","1"]],
  s28:[["fxteams","Microsoft Teams","M"],["fxcred","Credential Manager","C"]],s29:[["fxprint","Printers & scanners","P"],["fxsvc","Services","V"]]
};
function fxOf(d){return d&&d.vm&&d.vm.fx||null;}
function fxApps(d){var f=fxOf(d);return f?(FX_APPS[f.id]||[]):[];}
function fxIsApp(id){return typeof id==="string"&&id.indexOf("fx")===0;}
function fxSetup(id,d,v){
  var f={id:id};
  if(id==="s22"){f.offline=true;f.usedGB=49.6;f.deletedGB=6.2;f.recvOk=false;f.last="2 days ago";}
  if(id==="s23"){f.ext=[{n:"Shopping Helper Pro",bad:true},{n:"Grammar Checker"},{n:"Dark Reader"}];f.home="http://search-boost.biz";f.engine="BoostSearch";f.apps=[{n:"Free PDF Toolbar",bad:true},{n:"Microsoft 365 Apps"},{n:"Google Chrome"}];}
  if(id==="s24"){f.procs=[{n:"chrome.exe",cpu:6,mem:640},{n:"Teams.exe",cpu:4,mem:410},{n:"OneDrive.exe",cpu:1,mem:120},{n:"explorer.exe",cpu:1,mem:95},{n:"MsMpEng.exe",cpu:3,mem:220},{n:"UpdateHelper.exe",cpu:88,mem:790,bad:true}];f.startup=[{n:"OneDrive",on:true},{n:"Microsoft Teams",on:true},{n:"UpdateHelper",on:true,bad:true}];f.tab="procs";f.killed=false;}
  if(id==="s25"){f.total=118;f.free=1.2;f.rb=14.2;f.temp=8.6;f.dl=22.4;f.showDl=false;f.touched=false;}
  if(id==="s26"){f.mapped=false;f.path="\\\\file01\\finance";f.persist=true;f.msg="";f.tried=false;S.vmIn.mpath="";}
  if(id==="s27"){f.paused=true;f.problems=[{id:"p1",name:"Budget: final?.xlsx",fix:"Budget final.xlsx",why:"The name has characters OneDrive does not allow (: and ?)."}];f.msg="";}
  if(id==="s28"){f.creds=[{id:"c1",n:"MicrosoftOffice16_Data:SSPI:jamie@practice.local",stale:true},{id:"c2",n:"msteams_adalsso/cache",stale:true},{id:"c3",n:"Practice-Corp Wi-Fi profile",stale:false}];f.signed=false;f.tries=0;f.msg="";}
  if(id==="s29"){f.def="Floor 1 Copier";f.stuck=true;f.jobs=3;f.tested=false;f.msg="";f.view="list";}
  v.fx=f;
}
function fxWin(d,app){
  var f=fxOf(d);if(!f){return "";}
  var m={fxoutlook:fxOutlook,fxedge:fxEdge,fxapps:fxAppsWin,fxtask:fxTask,fxstore:fxStore,fxdrive:fxDrive,fxod:fxOd,fxteams:fxTeams,fxcred:fxCred,fxprint:fxPrint,fxsvc:fxSvc}[app];
  return m?m(d,f):"";
}
function fxShell(title,body,cls){return '<div class="win fxwin '+(cls||"")+'">'+winChrome(title)+'<div class="fxbody">'+body+'</div></div>';}
function fxMsg(t,bad){return t?'<div class="wmsg'+(bad===false?'':' bad')+'" role="status">'+esc(t)+'</div>':"";}
function fxBtn(t,a,o){return wb(t,a,o);}
function fxNeedAdmin(d){return vmAskElevate(d);}

/* ---------- s22 Outlook ---------- */
function olFull(f){return f.usedGB>=45;}
function fxOutlook(d,f){
  var st=f.offline?"Working Offline":olFull(f)?"Connected (mailbox full)":"Connected to Microsoft Exchange";
  var mails=f.recvOk?[["Today","Finance team","Invoice approvals for this week"],["Today","IT notices","Planned maintenance on Friday"]]:[];
  mails=mails.concat([["2 days ago","Dana Whitfield","Re: Budget review"],["2 days ago","HR","Open enrollment reminder"]]);
  return fxShell("Inbox - Outlook",'<div class="fxbar">'+fxBtn("Send/Receive","fxOlSend",{pri:1})+fxBtn(f.offline?"Work Offline: ON":"Work Offline: off","fxOlOffline")+fxBtn("Mailbox cleanup","fxOlClean")+'</div>'+
    '<table class="fxt"><thead><tr><th>Received</th><th>From</th><th>Subject</th></tr></thead><tbody>'+mails.map(function(m){return '<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td><td>'+esc(m[2])+'</td></tr>';}).join("")+'</tbody></table>'+
    (f.msg?fxMsg(f.msg,f.msg.indexOf("new mail")>-1&&f.recvOk):"")+
    (f.clean?'<div class="fxcard"><b>Mailbox size</b><p>'+f.usedGB.toFixed(1)+' GB of 50 GB used ('+Math.round(f.usedGB*2)+'%).</p><p>Deleted Items: '+f.deletedGB.toFixed(1)+' GB.</p>'+fxBtn("Empty Deleted Items","fxOlEmpty")+'</div>':"")+
    '<div class="fxstatus">'+esc(st)+' &middot; Last received: '+esc(f.last)+'</div>');
}
A.fxOlOffline=function(){var f=fxOf(curDev());f.offline=!f.offline;f.msg=f.offline?"":"Outlook is back online.";};
A.fxOlClean=function(){var f=fxOf(curDev());f.clean=!f.clean;};
A.fxOlEmpty=function(){var f=fxOf(curDev());f.usedGB=+(f.usedGB-f.deletedGB).toFixed(1);f.deletedGB=0;f.msg="Deleted Items emptied.";};
A.fxOlSend=function(){var f=fxOf(curDev());
  if(f.offline){f.msg="Outlook is working offline, so nothing can be sent or received. Turn off Work Offline.";return;}
  if(olFull(f)){f.msg="Exchange is rejecting new mail because the mailbox is almost full (99%). Free up space first.";return;}
  f.recvOk=true;f.last="Just now";f.msg="2 new mail items received.";};

/* ---------- s23 hijacked browser ---------- */
function fxEdge(d,f){
  var t=f.tab||"ext",tabs='<div class="fxtabs">'+[["ext","Extensions"],["home","Startup and search"]].map(function(x){return '<button type="button" class="'+(t===x[0]?'on':'')+'" data-a="fxTab" data-t="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>',b;
  if(t==="ext"){b='<h4>Installed extensions</h4>'+f.ext.map(function(e){return '<div class="fxrow"><span>'+esc(e.n)+'</span>'+fxBtn("Remove","fxExtDel",{sm:1,d:{n:e.n}})+'</div>';}).join("")+(f.ext.length?"":"<p>No extensions.</p>");}
  else{b='<h4>When Edge starts</h4><p>Home page: <code>'+esc(f.home)+'</code></p><div class="fxbar">'+fxBtn("Use the company page (intranet.practice.local)","fxHome",{sm:1,d:{v:"https://intranet.practice.local"}})+'</div>'+
    '<h4>Search engine</h4><p>Current: <b>'+esc(f.engine)+'</b></p><div class="fxbar">'+["Bing","BoostSearch"].map(function(e){return fxBtn(e,"fxEngine",{sm:1,d:{v:e}});}).join("")+'</div>';}
  return fxShell("Settings - Microsoft Edge",tabs+b+fxMsg(f.msg,false));
}
A.fxTab=function(ds){fxOf(curDev()).tab=ds.t;};
A.fxExtDel=function(ds){var f=fxOf(curDev());f.ext=f.ext.filter(function(e){return e.n!==ds.n;});f.msg="Removed "+ds.n+".";};
A.fxHome=function(ds){fxOf(curDev()).home=ds.v;};
A.fxEngine=function(ds){fxOf(curDev()).engine=ds.v;};
function fxAppsWin(d,f){
  return fxShell("Apps & features",'<h4>Installed apps</h4>'+f.apps.map(function(a){return '<div class="fxrow"><span>'+esc(a.n)+'</span>'+fxBtn("Uninstall","fxAppDel",{sm:1,d:{n:a.n}})+'</div>';}).join("")+fxMsg(f.msg,false));
}
A.fxAppDel=function(ds){var d=curDev(),f=fxOf(d);
  if(!isAdminSess(d)){fxNeedAdmin(d);f.msg="Administrator approval is needed to uninstall apps.";return;}
  var a=f.apps.filter(function(x){return x.n===ds.n;})[0];
  if(a&&!a.bad){f.msg="That app is needed for work. Only remove the one that should not be here.";return;}
  f.apps=f.apps.filter(function(x){return x.n!==ds.n;});f.msg="Uninstalled "+ds.n+".";};

/* ---------- s24 slow laptop ---------- */
function fxCpu(f){var n=0;f.procs.forEach(function(p){n+=p.cpu;});return Math.min(100,n);}
function fxTask(d,f){
  var t=f.tab||"procs",tabs='<div class="fxtabs">'+[["procs","Processes"],["startup","Startup apps"]].map(function(x){return '<button type="button" class="'+(t===x[0]?'on':'')+'" data-a="fxTab" data-t="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>',b;
  if(t==="procs"){b='<p class="fxhot">CPU: <b>'+fxCpu(f)+'%</b></p><table class="fxt"><thead><tr><th>Name</th><th>CPU</th><th>Memory</th><th></th></tr></thead><tbody>'+f.procs.slice().sort(function(a,b2){return b2.cpu-a.cpu;}).map(function(p){return '<tr><td>'+esc(p.n)+'</td><td'+(p.cpu>50?' class="hot"':'')+'>'+p.cpu+'%</td><td>'+p.mem+' MB</td><td>'+fxBtn("End task","fxEnd",{sm:1,d:{n:p.n}})+'</td></tr>';}).join("")+'</tbody></table>';}
  else{b='<table class="fxt"><thead><tr><th>Name</th><th>Status</th><th></th></tr></thead><tbody>'+f.startup.map(function(s){return '<tr><td>'+esc(s.n)+'</td><td>'+(s.on?"Enabled":"Disabled")+'</td><td>'+fxBtn(s.on?"Disable":"Enable","fxStart",{sm:1,d:{n:s.n}})+'</td></tr>';}).join("")+'</tbody></table>';}
  return fxShell("Task Manager",tabs+b+fxMsg(f.msg,false));
}
A.fxEnd=function(ds){var f=fxOf(curDev()),p=f.procs.filter(function(x){return x.n===ds.n;})[0];if(!p){return;}
  f.procs=f.procs.filter(function(x){return x.n!==ds.n;});if(p.bad){f.killed=true;f.msg="Ended "+ds.n+". CPU is back to normal.";}else{f.msg="Ended "+ds.n+". The user may have lost unsaved work in it. Ask before ending a program they are using.";}};
A.fxStart=function(ds){var f=fxOf(curDev()),s=f.startup.filter(function(x){return x.n===ds.n;})[0];if(s){s.on=!s.on;}};

/* ---------- s25 disk full ---------- */
function fxFree(f){return +(f.free).toFixed(1);}
function fxStore(d,f){
  var used=f.total-f.free,pct=Math.round(used/f.total*100);
  return fxShell("Storage",'<h4>Local disk (C:)</h4><div class="fxmeter"><i style="width:'+pct+'%"></i></div><p><b>'+fxFree(f)+' GB free</b> of '+f.total+' GB ('+pct+'% used)</p>'+
    '<div class="fxrow"><span>Recycle Bin: '+f.rb.toFixed(1)+' GB</span>'+fxBtn("Empty Recycle Bin","fxClean",{sm:1,d:{k:"rb"}})+'</div>'+
    '<div class="fxrow"><span>Temporary files: '+f.temp.toFixed(1)+' GB</span>'+fxBtn("Remove temporary files","fxClean",{sm:1,d:{k:"temp"}})+'</div>'+
    '<div class="fxrow"><span>Downloads: '+f.dl.toFixed(1)+' GB (the user\'s files)</span>'+fxBtn(f.showDl?"Hide":"Look","fxDl",{sm:1})+'</div>'+
    (f.showDl?'<div class="fxcard"><div class="fxrow"><span>Windows11.iso &middot; 5.1 GB</span>'+fxBtn("Delete","fxDlDel",{sm:1,d:{g:"5.1"}})+'</div><div class="fxrow"><span>Family-video-backup.zip &middot; 17.3 GB</span>'+fxBtn("Delete","fxDlDel",{sm:1,d:{g:"17.3"}})+'</div></div>':"")+fxMsg(f.msg,false));
}
A.fxClean=function(ds){var f=fxOf(curDev()),g=f[ds.k];if(!g){f.msg="Nothing left to remove there.";return;}f.free=+(f.free+g).toFixed(1);f[ds.k]=0;f.msg="Freed "+g.toFixed(1)+" GB.";};
A.fxDl=function(){var f=fxOf(curDev());f.showDl=!f.showDl;};
A.fxDlDel=function(ds){var f=fxOf(curDev());f.touched=true;f.free=+(f.free+(+ds.g)).toFixed(1);f.dl=+(f.dl-(+ds.g)).toFixed(1);f.msg="Deleted. These were the user's personal files. Always ask before deleting someone's files.";};

/* ---------- s26 mapped drive ---------- */
function fxDrive(d,f){
  return fxShell("Network drives",'<h4>This PC</h4><div class="fxrow"><span><b>Finance (F:)</b> '+(f.mapped?'<span class="fxok">Connected</span>':'<span class="fxbad">Disconnected</span>')+'<br><small>'+esc(f.path)+(f.persist?"":" (not reconnected at sign-in)")+'</small></span>'+fxBtn("Reconnect","fxReconnect",{sm:1})+'</div>'+
    '<h4>Map network drive</h4>'+vi("mpath","Folder (example: \\\\server\\share)","text","","fxMap")+'<div class="fxbar">'+fxBtn(f.persist?"Reconnect at sign-in: yes":"Reconnect at sign-in: no","fxPersist",{sm:1})+fxBtn("Finish","fxMap",{pri:1,sm:1})+'</div>'+fxMsg(f.msg,f.mapped));
}
A.fxReconnect=function(){var f=fxOf(curDev());f.tried=true;f.msg=f.mapped?"F: is already connected.":"The network name cannot be found ("+f.path+"). The saved path points to a server that does not exist.";};
A.fxPersist=function(){var f=fxOf(curDev());f.persist=!f.persist;};
A.fxMap=function(){var f=fxOf(curDev()),p=String(S.vmIn.mpath||"").trim().toLowerCase().replace(/\/+/g,"\\");
  if(p!=="\\\\files01\\finance"){f.msg="Windows cannot find "+(S.vmIn.mpath||"that folder")+". Check the server and share name.";return;}
  f.mapped=true;f.path="\\\\files01\\finance";f.msg="F: is now connected to \\\\files01\\finance.";};

/* ---------- s27 OneDrive ---------- */
function fxOd(d,f){
  var up=!f.paused&&!f.problems.length;
  return fxShell("OneDrive",'<h4>'+(up?"You're up to date":f.paused?"Sync paused":"Sync problems")+'</h4><p>'+(f.paused?"Syncing has been paused for 3 days.":up?"All files are in sync.":"Some files can't sync.")+'</p><div class="fxbar">'+(f.paused?fxBtn("Resume syncing","fxOdResume",{pri:1,sm:1}):"")+'</div>'+
    (f.problems.length?'<h4>Files with problems</h4>'+f.problems.map(function(p){return '<div class="fxrow"><span>'+esc(p.name)+'<br><small>'+esc(p.why)+'</small></span>'+fxBtn("Rename it","fxOdFix",{sm:1,d:{id:p.id}})+'</div>';}).join(""):"")+fxMsg(f.msg,false));
}
A.fxOdResume=function(){var f=fxOf(curDev());f.paused=false;f.msg="Syncing resumed.";};
A.fxOdFix=function(ds){var f=fxOf(curDev());f.problems=f.problems.filter(function(p){return p.id!==ds.id;});f.msg="Renamed. OneDrive can sync it now.";};

/* ---------- s28 password loop ---------- */
function fxTeams(d,f){
  return fxShell("Microsoft Teams",f.signed?'<h4>You are signed in</h4><p>Jamie Cole &middot; Practice Corp</p>':'<h4>Sign in</h4><p>jamie.cole@practice.local</p><p class="small">Jamie changed her password yesterday and knows the new one.</p>'+fxBtn("Jamie types her new password","fxTeamsIn",{pri:1,sm:1})+(f.tries?'<p class="fxbad">Your password was rejected ('+f.tries+' tries). Teams keeps asking again.</p>':""));
}
A.fxTeamsIn=function(){var f=fxOf(curDev()),stale=f.creds.some(function(c){return c.stale;});if(stale){f.tries++;f.msg="";}else{f.signed=true;f.msg="";}};
function fxCred(d,f){
  return fxShell("Credential Manager",'<h4>Windows Credentials</h4>'+f.creds.map(function(c){return '<div class="fxrow"><span>'+esc(c.n)+'</span>'+fxBtn("Remove","fxCredDel",{sm:1,d:{id:c.id}})+'</div>';}).join("")+(f.creds.length?"":"<p>No saved credentials.</p>")+fxMsg(f.msg,false));
}
A.fxCredDel=function(ds){var f=fxOf(curDev()),c=f.creds.filter(function(x){return x.id===ds.id;})[0];if(!c){return;}f.creds=f.creds.filter(function(x){return x.id!==ds.id;});f.msg=c.stale?"Removed the old saved sign-in.":"Removed. That was not the problem, so the Wi-Fi profile may need to be added again.";};

/* ---------- s29 printer ---------- */
function fxPrint(d,f){
  var list=[["Floor 1 Copier","Offline"],["Floor 2 Printer","Ready"]];
  var q=f.view==="queue"?'<div class="fxcard"><b>Print queue</b>'+(f.jobs?Array.apply(null,Array(f.jobs)).map(function(x,i){return '<div class="fxrow"><span>Document '+(i+1)+' &middot; '+(f.stuck?"Deleting - stuck":"Printing")+'</span></div>';}).join("")+fxBtn("Cancel all documents","fxCancelJobs",{sm:1}):'<p>The queue is empty.</p>')+'</div>':"";
  return fxShell("Printers & scanners",list.map(function(p){return '<div class="fxrow"><span><b>'+esc(p[0])+'</b> '+(f.def===p[0]?'<span class="fxok">Default</span> ':'')+'<small>'+esc(p[1])+'</small></span>'+fxBtn("Set as default","fxDefault",{sm:1,d:{n:p[0]}})+'</div>';}).join("")+
    '<div class="fxbar">'+fxBtn("Open print queue","fxQueue",{sm:1})+fxBtn("Print a test page","fxTest",{sm:1,pri:1})+'</div>'+q+fxMsg(f.msg,f.tested));
}
A.fxDefault=function(ds){fxOf(curDev()).def=ds.n;};
A.fxQueue=function(){var f=fxOf(curDev());f.view=f.view==="queue"?"list":"queue";};
A.fxCancelJobs=function(){var f=fxOf(curDev());if(f.stuck){f.msg="The documents are stuck on Deleting. The Print Spooler service has to be restarted first (open Services).";return;}f.jobs=0;f.msg="Queue cleared.";};
A.fxTest=function(){var f=fxOf(curDev());
  if(f.def!=="Floor 2 Printer"){f.msg="The test page went to "+f.def+", which is offline. Set the Floor 2 Printer as the default.";return;}
  if(f.stuck){f.msg="The test page is waiting behind the stuck documents. Restart the Print Spooler service.";return;}
  f.tested=true;f.msg="Test page printed on Floor 2 Printer.";};
function fxSvc(d,f){
  return fxShell("Services",'<table class="fxt"><thead><tr><th>Name</th><th>Status</th><th></th></tr></thead><tbody><tr><td>DNS Client</td><td>Running</td><td></td></tr><tr><td>Print Spooler</td><td>Running</td><td>'+fxBtn("Restart","fxSpool",{sm:1})+'</td></tr><tr><td>Windows Update</td><td>Running</td><td></td></tr></tbody></table>'+fxMsg(f.msg,false));
}
function fxRestartSpooler(d,f){
  if(!isAdminSess(d)){fxNeedAdmin(d);return false;}
  f.stuck=false;f.jobs=0;f.spoolerRestarted=true;return true;
}
A.fxSpool=function(){var d=curDev(),f=fxOf(d);if(fxRestartSpooler(d,f)){f.msg="Print Spooler restarted. The stuck documents are gone.";}else{f.msg="Administrator approval is needed to restart a service.";}};

/* ---------- terminal commands used by these tickets ---------- */
function fxCmd(d,raw){
  var f=fxOf(d),c=raw.toLowerCase().replace(/\s+/g," ").trim();if(!f){return null;}
  if(f.id==="s26"&&(c==="net use"||c.indexOf("net use ")===0)){
    var m=raw.trim().match(/^net use\s+f:\s+(\S+)(\s+\/persistent:(yes|no))?/i);
    if(m){if(m[1].toLowerCase()==="\\\\files01\\finance"){f.mapped=true;f.path="\\\\files01\\finance";f.persist=!/no/i.test(m[3]||"yes");return ["The command completed successfully."];}return ["System error 53 has occurred.","","The network path was not found."];}
    return ["New connections will be remembered.","","Status       Local     Remote                    Network","-------------------------------------------------------------------------------",(f.mapped?"OK":"Unavailable")+"           F:        "+f.path+"        Microsoft Windows Network","The command completed successfully."];
  }
  if(f.id==="s29"&&(c==="net stop spooler"||c==="net start spooler")){
    if(!isAdminSess(d)){return ["System error 5 has occurred.","","Access is denied."];}
    if(c==="net stop spooler"){f.stopped=true;return ["The Print Spooler service is stopping.","The Print Spooler service was stopped successfully."];}
    f.stuck=false;f.jobs=0;f.stopped=false;f.spoolerRestarted=true;return ["The Print Spooler service is starting.","The Print Spooler service was started successfully."];
  }
  return null;
}

/* ---------- done-when checks ---------- */
function fxSteps(id){
  var f=fxOf(D("d3"))||{};
  if(id==="s22"){return [["Turned off Work Offline",f.offline===false],["Freed space in the mailbox (emptied Deleted Items)",f.usedGB!==undefined&&!olFull(f)],["Send/Receive brings in new mail",!!f.recvOk&&!f.offline&&!olFull(f)]];}
  if(id==="s23"){return [["Removed the rogue extension",!!f.ext&&!f.ext.some(function(e){return e.bad;})],["Home page and search engine back to normal",f.home==="https://intranet.practice.local"&&f.engine==="Bing"],["Uninstalled the unwanted toolbar",!!f.apps&&!f.apps.some(function(a){return a.bad;})]];}
  if(id==="s24"){return [["Ended the runaway process",!!f.killed],["Turned off its startup entry so it does not return",!!f.startup&&f.startup.every(function(s){return !s.bad||!s.on;})],["CPU is back to normal",!!f.procs&&fxCpu(f)<25]];}
  if(id==="s25"){return [["At least 15 GB free on C:",fxFree(f)>=15],["Did not delete the user's own files",f.touched===false]];}
  if(id==="s26"){return [["Found the saved path is wrong (tried Reconnect or net use)",!!f.tried||!!f.mapped],["F: connected to \\\\files01\\finance",!!f.mapped],["Reconnects at sign-in",!!f.mapped&&!!f.persist]];}
  if(id==="s27"){return [["Resumed syncing",f.paused===false],["Renamed the file OneDrive could not sync",!!f.problems&&f.problems.length===0]];}
  if(id==="s28"){return [["Removed the old saved sign-ins",!!f.creds&&!f.creds.some(function(c){return c.stale;})],["Teams signs in without asking again",!!f.signed]];}
  if(id==="s29"){return [["Floor 2 Printer is the default",f.def==="Floor 2 Printer"],["Restarted the Print Spooler and cleared the stuck documents",!!f.spoolerRestarted&&!f.stuck],["Test page prints",!!f.tested]];}
  return [];
}
