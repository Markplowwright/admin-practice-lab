const test=require("node:test"),assert=require("node:assert/strict");
const {JSDOM,VirtualConsole}=require("jsdom"),fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
const files=["state.js","ui.js","rules.js","ad.js","entra.js","m365.js","exchange.js","intune.js","vm.js","net.js","netui.js","fixit.js","devmgr.js","remote.js","procure.js","kb.js","guide.js","shell.js","mobile.js","render.js","analytics.js"];
function lab(){
  const html="<!doctype html><html><head></head><body data-portal=\"m365\"><div id=\"app\"></div><div id=\"intro\"></div><div id=\"pop\" hidden></div><div id=\"modal\" hidden></div><div id=\"toast\" hidden></div>"+
    files.map(n=>"<script>"+fs.readFileSync(path.join(root,"js",n),"utf8").replace(/<\/script/gi,"<\\/script")+"</script>").join("")+"</body></html>";
  return new JSDOM(html,{runScripts:"dangerously",url:"https://admin-practice.test/",pretendToBeVisual:true,virtualConsole:new VirtualConsole(),
    beforeParse:function(w){w.scrollTo=function(){};w.matchMedia=function(){return {matches:false,addEventListener:function(){}};};}}).window;
}
/* start a ticket the way a learner does: remote tickets are joined through the remote support tool */
function begin(id){const w=lab();w.S.onboarded=true;w.A.startScenario({id:id});
  if(w.S.portal==="remote"){w.A.rJoin({id:"d3"});}
  w.render();return w;}
const F=w=>w.D("d3").vm.fx, done=(w,id)=>w.scenarioDone(id);
function admin(w){const v=w.D("d3").vm;v.elev=true;}

test("all eight fix-it tickets are remote, start unsolved and open a session on a named laptop",()=>{
  ["s22","s23","s24","s25","s26","s27","s28","s29"].forEach(id=>{
    const w=begin(id);assert.equal(done(w,id),false,id+" starts unsolved");
    assert.equal(w.S.page,"session",id);assert.ok(w.document.querySelector(".remotelap .vm"),id+" shows the laptop in the session");
    assert.match(w.D("d3").name,/-LT01$/);assert.equal(w.netModeLabel(id),"Remote session");
  });
});
test("s22 Outlook: offline off, then mailbox space, then Send/Receive",()=>{
  const w=begin("s22");w.A.fxOlSend();assert.match(F(w).msg,/offline/);
  w.A.fxOlOffline();w.A.fxOlSend();assert.match(F(w).msg,/mailbox is almost full/);assert.equal(done(w,"s22"),false);
  w.A.fxOlEmpty();assert.equal(done(w,"s22"),false,"still needs a Send/Receive");
  w.A.fxOlSend();assert.equal(done(w,"s22"),true);
});
test("s23 browser: extension, home and search, and the toolbar all have to go; removing the uninstall needs an administrator",()=>{
  const w=begin("s23");w.A.fxExtDel({n:"Shopping Helper Pro"});w.A.fxHome({v:"https://intranet.practice.local"});w.A.fxEngine({v:"Bing"});
  assert.equal(done(w,"s23"),false);
  w.A.fxAppDel({n:"Free PDF Toolbar"});assert.ok(w.D("d3").vm.uac,"asks for an administrator");assert.equal(done(w,"s23"),false);
  admin(w);w.A.fxAppDel({n:"Microsoft 365 Apps"});assert.match(F(w).msg,/needed for work/);
  w.A.fxAppDel({n:"Free PDF Toolbar"});assert.equal(done(w,"s23"),true);
});
test("s24 slow laptop: end the runaway task and its startup entry",()=>{
  const w=begin("s24");assert.ok(w.fxCpu(F(w))>=90);
  w.A.fxEnd({n:"chrome.exe"});assert.match(F(w).msg,/unsaved work/);assert.equal(done(w,"s24"),false);
  w.A.fxEnd({n:"UpdateHelper.exe"});assert.equal(done(w,"s24"),false,"it would return after a restart");
  w.A.fxStart({n:"UpdateHelper"});assert.equal(done(w,"s24"),true);
});
test("s25 disk full: clean safe space; deleting the user's files fails the ticket",()=>{
  const w=begin("s25");w.A.fxClean({k:"rb"});w.A.fxClean({k:"temp"});assert.equal(done(w,"s25"),true);
  const x=begin("s25");x.A.fxDlDel({g:"17.3"});assert.equal(done(x,"s25"),false,"touching Downloads is not allowed");
});
test("s26 mapped drive: a typo path fails, the right one maps, and net use works",()=>{
  const w=begin("s26");w.A.fxReconnect();assert.match(F(w).msg,/cannot be found/);
  w.S.vmIn.mpath="\\\\files02\\finance";w.A.fxMap();assert.equal(F(w).mapped,false);
  w.S.vmIn.mpath="\\\\files01\\finance";w.A.fxMap();assert.equal(done(w,"s26"),true);
  const x=begin("s26");assert.equal(x.netCmd(x.D("d3"),"net use F: \\\\files01\\finance /persistent:yes")[0],"The command completed successfully.");assert.equal(done(x,"s26"),true);
});
test("s27 OneDrive: resume and rename",()=>{
  const w=begin("s27");w.A.fxOdResume();assert.equal(done(w,"s27"),false);w.A.fxOdFix({id:"p1"});assert.equal(done(w,"s27"),true);
});
test("s28 password loop: signing in loops until the stale saved credentials are removed",()=>{
  const w=begin("s28");w.A.fxTeamsIn();w.A.fxTeamsIn();assert.equal(F(w).tries,2);assert.equal(done(w,"s28"),false);
  w.A.fxCredDel({id:"c3"});w.A.fxCredDel({id:"c1"});w.A.fxTeamsIn();assert.equal(F(w).signed,false,"one stale entry is left");
  w.A.fxCredDel({id:"c2"});w.A.fxTeamsIn();assert.equal(done(w,"s28"),true);
});
test("s29 printer: default printer, stuck spooler needs an administrator, then the test page prints",()=>{
  const w=begin("s29");w.A.fxTest();assert.match(F(w).msg,/offline/);
  w.A.fxDefault({n:"Floor 2 Printer"});w.A.fxCancelJobs();assert.match(F(w).msg,/stuck/);
  w.A.fxSpool();assert.ok(w.D("d3").vm.uac,"restarting a service asks for an administrator");assert.equal(F(w).stuck,true);
  admin(w);w.A.fxSpool();assert.equal(F(w).stuck,false);w.A.fxTest();assert.equal(done(w,"s29"),true);
  const x=begin("s29");admin(x);assert.ok(x.netCmd(x.D("d3"),"net stop spooler"));x.netCmd(x.D("d3"),"net start spooler");assert.equal(x.fxOf(x.D("d3")).stuck,false);
});
test("the hub and queue group Level 7 into Remote session and At the desk with a badge on every ticket",()=>{
  const w=lab();w.S.onboarded=true;w.A.go({p:"learn",pg:"path"});w.render();
  w.A.levelGo({n:"7"});w.render();const sec=w.document.querySelector("#lvl-7"),heads=[].map.call(sec.querySelectorAll(".hgh b"),h=>h.textContent.replace(/\s+\(\d+\)/,""));
  assert.equal(heads.join("|"),"Remote session|At the desk");
  const rows=sec.querySelectorAll(".hgrp .tk");assert.equal(rows.length,15);
  [].forEach.call(rows,r=>assert.match(r.textContent,/Remote session|At the desk/));
  assert.equal(sec.querySelectorAll(".hgrp")[0].querySelectorAll(".tk").length,10);
  w.A.ticketQueue({n:7});w.A.go({p:"env",pg:"map"});w.render();
  const hs=[].map.call(w.document.querySelectorAll(".dock h5.tkm"),h=>h.textContent);assert.equal(hs.join("|"),"Remote session|At the desk");
});
