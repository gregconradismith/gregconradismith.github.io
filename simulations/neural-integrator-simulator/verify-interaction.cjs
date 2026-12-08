/* Meaningful controller/session checks; real browser rendering is checked separately. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Session=require('./session.js');
const {Controller,PRESETS}=require('./app.js');
let checks=0;
function check(condition,message){assert.ok(condition,message);checks++;}
function equal(actual,expected,message){assert.deepEqual(actual,expected,message);checks++;}
function near(actual,expected,tolerance,message){check(Math.abs(actual-expected)<=tolerance,`${message}: ${actual} vs ${expected}`);}
const s=new Session(),messages=[],ui=new Controller(s,message=>messages.push(message));
equal([s.running,s.t,ui.speed,ui.windowMs],[false,0,.01,300],'paused short-view startup');
ui.pulse(1,20);equal([s.t,...s.state],[0,0,0],'applying pulse does not advance or reset state');
ui.advance(100);near(s.state[0],.399280650263,2e-10,'default pulse stores expected coordinate');
equal(s.input,0,'manual advance resolves pulse end');
const state=[...s.state],t=s.t,rows=s.history.length;
ui.preset('neutral');equal([s.t,...s.state],[t,...state],'feedback preset preserves state/time');
check(s.history.length>rows,'parameter change retained as historical event');
equal(s.params.w,2,'neutral preset exact feedback');
ui.advance(10000);equal(ui.windowMs,100000,'long advance opens long view');
near(s.state[0],state[0],1e-12,'neutral state retained during long advance');
const historyBefore=s.history.length;
ui.setWindow(300000);ui.setSpeed(100);equal(s.history.length,historyBefore,'view and speed do not mutate dynamics history');
ui.toggle();check(s.running,'Run toggles on');const before=s.t;ui.frame(10);near(s.t-before,1000,1e-10,'speed100 advances1000ms per10ms wall time');
ui.pause();const paused=s.t;ui.frame(200);equal(s.t,paused,'paused frame cannot advance');
ui.setSpeed(.001);ui.toggle();const slow=s.t;ui.frame(1);near(s.t-slow,.001,1e-9,'fractional slow playback advances');ui.pause();
ui.restart();equal([s.t,...s.state,s.params.w,s.running],[0,0,0,2,false],'Restart keeps parameters and pauses');
ui.perturb('across',.2);near(s.state[0]+s.state[1],.4,1e-12,'across perturbation changes sum');
ui.advance(100);near(s.state[0]+s.state[1],0,1e-12,'fast sum relaxation visible after advance');
ui.perturb('along',.2);const d=s.state[0]-s.state[1];ui.advance(10000);near(s.state[0]-s.state[1],d,1e-12,'along perturbation retained at balance');
ui.pulse(-1,20);ui.inputOff();equal(s.input,0,'Input off cancels active pulse');
const beforeCSV=JSON.stringify({t:s.t,state:s.state,params:s.params,history:s.history,pulse:s.pendingPulse});
const csv=ui.toCSV();check(csv.startsWith('time_ms,x1,x2,sum,difference,opposed_input_u,tau_ms,ws,w,vs,v,event'),'CSV contains units/parameters/events');
equal(JSON.stringify({t:s.t,state:s.state,params:s.params,history:s.history,pulse:s.pendingPulse}),beforeCSV,'CSV export preserves complete state');
for(const name of Object.keys(PRESETS)){ui.preset(name);equal(s.params.w,PRESETS[name],`preset ${name}`);}
const safety=new Session(),safetyUI=new Controller(safety);safetyUI.setParameters({w:2.1});safetyUI.perturb('along',1);safetyUI.advance(10000);check(safety.safetyStopped,'growth triggers visible safety-stop state');
assert.throws(()=>safetyUI.toggle(),/Restart/);checks++;
safetyUI.restart();check(!safety.safetyStopped,'restart recovers safety stop');
for(const [method,value] of [['setSpeed',0],['setSpeed',NaN],['setWindow',1],['advance',-1]]){assert.throws(()=>ui[method](value));checks++;}
assert.throws(()=>ui.frame(-1));checks++;
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),app=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);equal(new Set(ids).size,ids.length,'HTML ids unique');
for(const match of app.matchAll(/\$\('([^']+)'\)/g))check(ids.includes(match[1]),`DOM binding exists: ${match[1]}`);
for(const id of ['preset','feedback','tau','pulseAmplitude','pulseDuration','perturbAmount','window','speed'])check(html.includes(`for="${id}"`),`control label: ${id}`);
for(const id of ['phase','states','modes','input'])check(new RegExp(`<canvas id="${id}"[^>]+aria-label=`).test(html),`accessible canvas: ${id}`);
const speedMarkup=html.match(/<select id="speed">([\s\S]*?)<\/select>/)[1];
const speedValues=[...speedMarkup.matchAll(/value="([^"]+)"/g)].map(match=>match[1]);
for(const speed of [.001,.01,.1,1,10,100])check(speedValues.includes(String(speed)),`playback option matches canonical control value ${speed}`);
check(/value="0\.01" selected/.test(speedMarkup),'default playback option explicitly selected');
check(html.indexOf('src="model.js"')<html.indexOf('src="session.js"')&&html.indexOf('src="session.js"')<html.indexOf('src="app.js"'),'script dependencies ordered');
console.log(`Passed ${checks} interaction, export, and markup checks. Browser rendering and downloads require separate live UI verification.`);
