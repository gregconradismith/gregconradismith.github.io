/* Controls and Canvas views for the exact, signed two-unit teaching model.
   Plotting/playback conventions follow Greg's CBM browser simulators. */
(function (root) {
  'use strict';
  const PRESETS = Object.freeze({leaky:1.99, near:1.9999, neutral:2, unstable:2.0001});
  const SPEEDS = [.001,.01,.1,1,10,100];
  const WINDOWS = [300,3000,100000,300000];

  // This browser-independent controller is exercised by verify-interaction.cjs.
  class Controller {
    constructor(session, onChange=()=>{}) {
      this.session=session; this.onChange=onChange;
      this.speed=.01; this.windowMs=300;
      this.session.running=false;
    }
    changed(message) { this.onChange(message); return this; }
    toggle() {
      if(this.session.safetyStopped) throw new Error('Restart the trajectory before continuing after a safety stop.');
      this.session.running=!this.session.running;
      return this.changed(this.session.running?'Running.':'Paused.');
    }
    pause() { this.session.running=false; return this.changed('Paused.'); }
    restart() { this.session.restart(); this.session.running=false; return this.changed('Restarted at zero with the current parameters. Apply a pulse, then run or advance.'); }
    setParameters(patch) { this.session.setParameters(patch); return this.changed('Parameters changed at the current state. Existing history is preserved.'); }
    preset(name) {
      if(!Object.hasOwn(PRESETS,name)) throw new Error('Choose a listed feedback preset.');
      return this.setParameters({w:PRESETS[name]});
    }
    pulse(amplitude,durationMs) { this.session.pulse(amplitude,durationMs); return this.changed('Pulse applied. Run or advance to see the response.'); }
    inputOff() { this.session.cancelPulse(); return this.changed('Input is off. The current state is retained.'); }
    perturb(kind,amount) { this.session.perturb(kind,amount); return this.changed(kind==='along'?'Perturbed along the difference direction.':'Perturbed across the difference direction.'); }
    setSpeed(value) {
      if(!SPEEDS.includes(value)) throw new Error('Choose a listed playback speed.');
      this.speed=value; return this.changed('Playback speed changed; model parameters and history are unchanged.');
    }
    setWindow(value) {
      if(!WINDOWS.includes(value)) throw new Error('Choose a listed time window.');
      this.windowMs=value; return this.changed('Time window changed.');
    }
    advance(durationMs) {
      if(durationMs!==100 && durationMs!==10000) throw new Error('Choose a 100-ms or 10-s advance.');
      if(durationMs===10000 && this.windowMs<100000) this.windowMs=100000;
      this.session.advance(durationMs);
      return this.changed(this.session.stoppedReason || `Advanced ${durationMs===100?'100 ms':'10 s'}.`);
    }
    frame(elapsedMs) {
      if(!Number.isFinite(elapsedMs)||elapsedMs<0) throw new Error('Playback elapsed time must be finite and nonnegative.');
      if(!this.session.running) return;
      // Avoid a large jump after a suspended animation frame. Backgrounding pauses.
      this.session.advance(Math.min(elapsedMs,250)*this.speed);
      if(this.session.safetyStopped) this.changed(this.session.stoppedReason);
    }
    toCSV() { return this.session.toCSV({windowMs:this.windowMs}); }
  }

  const COLORS={ink:'#26313b',muted:'#697072',grid:'#e4ded3',x1:'#28549b',x2:'#b44b2b',difference:'#76519c',sum:'#26745c',input:'#565c65'};
  function number(value) {
    if(!Number.isFinite(value)) return value===Infinity?'∞':'—';
    if(Math.abs(value)<1e-12) return '0';
    if(Math.abs(value)>=10000 || Math.abs(value)<.001) return value.toExponential(3);
    return String(Number(value.toPrecision(5)));
  }
  function duration(value) { return Math.abs(value)>=1000?`${number(value/1000)} s`:`${number(value)} ms`; }

  function boot(document, env=root) {
    const $=id=>document.getElementById(id);
    const session=new env.IntegratorSession();
    const canvases=['phase','states','modes','input'].map($);
    let lastFrame=null;
    const controller=new Controller(session,(message)=>{ if(message) setStatus(message); syncControls(); draw(); });
    function setStatus(message) {
      const active=session.input!==0?` Input u = ${number(session.input)} until model time ${duration(session.t+session.pulseRemainingMs)}.`:'';
      $('status').textContent=message+active;
      $('status').classList.toggle('error',session.safetyStopped);
    }
    function syncControls() {
      $('play').textContent=session.running?'Pause':'Run';
      $('play').setAttribute('aria-pressed',String(session.running));
      $('feedback').value=String(session.params.w); $('tau').value=String(session.params.tau);
      $('preset').value=Object.entries(PRESETS).find(([,w])=>Math.abs(w-session.params.w)<1e-12)?.[0] || 'custom';
      $('speed').value=String(controller.speed); $('window').value=String(controller.windowMs);
      const mode=env.IntegratorModel.modes(session.params),epsilon=1+session.params.ws-session.params.w;
      const title=mode.regime==='neutral'?'Exact balance: neutral difference':mode.regime==='unstable'?`Unstable difference: ${duration(-mode.differenceTau)} growth time`:`${epsilon<=.00011?'Nearly ideal':'Leaky'}: ${duration(mode.differenceTau)} retention`;
      $('regime').textContent=`${title}. Sum mode: ${duration(mode.sumTau)}.`;
      $('regime').classList.toggle('unstable',mode.regime==='unstable');
      $('windowNote').textContent=`last ${duration(controller.windowMs)}`;
    }
    function updateNumbers() {
      $('clock').textContent=duration(session.t);
      $('x1Value').textContent=number(session.state[0]); $('x2Value').textContent=number(session.state[1]);
      $('differenceValue').textContent=number(session.state[0]-session.state[1]);
      $('sumValue').textContent=number(session.state[0]+session.state[1]); $('inputValue').textContent=number(session.input);
    }
    function fit(canvas) {
      const width=Math.max(220,canvas.clientWidth||canvas.width),height=canvas.clientHeight||canvas.height;
      const ratio=env.devicePixelRatio||1;
      if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)) {canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);}
      const ctx=canvas.getContext('2d'); ctx.setTransform(ratio,0,0,ratio,0,0); ctx.clearRect(0,0,width,height);
      ctx.fillStyle='#fffefa';ctx.fillRect(0,0,width,height);ctx.font='11px system-ui,sans-serif';
      return {ctx,width,height};
    }
    function history() {
      const start=Math.max(0,session.t-controller.windowMs),all=session.history;
      let first=all.findIndex(p=>p.t>=start); if(first<0)first=all.length-1;
      if(first>0)first--;
      return {records:all.slice(Math.max(0,first)),start,end:Math.max(controller.windowMs,session.t)};
    }
    function axes(box,xmin,xmax,ymin,ymax,xlabel,ylabel) {
      const {ctx,width,height}=box,m={l:53,r:14,t:14,b:34},w=width-m.l-m.r,h=height-m.t-m.b;
      const X=x=>m.l+(x-xmin)/(xmax-xmin)*w,Y=y=>height-m.b-(y-ymin)/(ymax-ymin)*h;
      ctx.lineWidth=1;ctx.setLineDash([]);ctx.textAlign='right';ctx.textBaseline='middle';
      for(let i=0;i<=4;i++) {
        const y=ymin+(ymax-ymin)*i/4;ctx.strokeStyle=COLORS.grid;ctx.beginPath();ctx.moveTo(m.l,Y(y));ctx.lineTo(width-m.r,Y(y));ctx.stroke();
        ctx.fillStyle=COLORS.muted;ctx.fillText(number(y),m.l-7,Y(y));
      }
      ctx.textAlign='center';ctx.textBaseline='top';
      for(let i=0;i<=4;i++) {
        const x=xmin+(xmax-xmin)*i/4;ctx.strokeStyle=COLORS.grid;ctx.beginPath();ctx.moveTo(X(x),m.t);ctx.lineTo(X(x),height-m.b);ctx.stroke();
        ctx.fillStyle=COLORS.muted;ctx.fillText(number(x),X(x),height-m.b+6);
      }
      ctx.fillStyle=COLORS.ink;ctx.fillText(xlabel,m.l+w/2,height-13);
      ctx.save();ctx.translate(12,m.t+h/2);ctx.rotate(-Math.PI/2);ctx.fillText(ylabel,0,0);ctx.restore();
      if(ymin<0&&ymax>0) {ctx.strokeStyle='#b9b4ab';ctx.beginPath();ctx.moveTo(m.l,Y(0));ctx.lineTo(width-m.r,Y(0));ctx.stroke();}
      return {X,Y,m,w,h};
    }
    function clip(box,a,fn) {const c=box.ctx;c.save();c.beginPath();c.rect(a.m.l,a.m.t,a.w,a.h);c.clip();fn();c.restore();}
    // Retain extrema within each horizontal pixel. This preserves short pulses
    // and jumps in long views instead of skipping every Nth sample.
    function envelope(records,key,X) {
      if(records.length<1000)return records;
      const selected=[],buckets=new Map();
      records.forEach((p,index)=>{const pixel=Math.floor(X(p.t));let b=buckets.get(pixel);if(!b){b={first:index,last:index,min:index,max:index};buckets.set(pixel,b);}b.last=index;if(p[key]<records[b.min][key])b.min=index;if(p[key]>records[b.max][key])b.max=index;});
      for(const b of buckets.values())for(const index of [...new Set([b.first,b.min,b.max,b.last])].sort((a,b)=>a-b))selected.push(records[index]);
      return selected;
    }
    function trace(canvas,data,series,ylabel) {
      const box=fit(canvas),{ctx}=box,seconds=controller.windowMs>=10000,unit=seconds?1000:1;
      let bound=series.reduce((max,s)=>data.records.reduce((a,p)=>Math.max(a,Math.abs(p[s.key])),max),0);
      bound=Math.max(series[0].key==='u'?1.2:1,bound*1.16);
      const a=axes(box,data.start/unit,data.end/unit,-bound,bound,`time (${seconds?'s':'ms'})`,ylabel);
      clip(box,a,()=>{
        for(const s of series) {
          const points=envelope(data.records,s.key,t=>a.X(t/unit));
          ctx.strokeStyle=s.color;ctx.lineWidth=1.9;ctx.setLineDash(s.dash||[]);ctx.beginPath();
          points.forEach((p,index)=>{const x=a.X(p.t/unit),y=a.Y(p[s.key]);if(index===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
          if(points.length){const p=points[points.length-1];ctx.setLineDash([]);ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(a.X(p.t/unit),a.Y(p[s.key]),2.7,0,2*Math.PI);ctx.fill();}
        }
      });
    }
    function phase(data) {
      const box=fit($('phase')),{ctx}=box;
      const bound=data.records.reduce((max,p)=>Math.max(max,Math.abs(p.x1)*1.18,Math.abs(p.x2)*1.18),1);
      const a=axes(box,-bound,bound,-bound,bound,'x₁ (arbitrary units)','x₂ (arbitrary units)');
      clip(box,a,()=>{
        ctx.lineWidth=1.5;ctx.strokeStyle=COLORS.difference;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(a.X(-bound),a.Y(bound));ctx.lineTo(a.X(bound),a.Y(-bound));ctx.stroke();
        ctx.strokeStyle=COLORS.sum;ctx.setLineDash([2,5]);ctx.beginPath();ctx.moveTo(a.X(-bound),a.Y(-bound));ctx.lineTo(a.X(bound),a.Y(bound));ctx.stroke();ctx.setLineDash([]);
        const mode=env.IntegratorModel.modes(session.params),gain=2*(session.params.vs-session.params.v)/session.params.tau;
        ctx.strokeStyle='#9c9b956e';ctx.lineWidth=1;
        for(let i=0;i<8;i++)for(let j=0;j<8;j++) {
          const x1=bound*(-.875+i*.25),x2=bound*(-.875+j*.25),sum=x1+x2,diff=x1-x2;
          const sd=-mode.sumRate*sum,dd=-mode.differenceRate*diff+gain*session.input;
          let dx=(sd+dd)/2*a.w/(2*bound),dy=-(sd-dd)/2*a.h/(2*bound),length=Math.hypot(dx,dy);
          if(length<1e-12)continue;dx=dx/length*7;dy=dy/length*7;
          const x=a.X(x1),y=a.Y(x2);ctx.beginPath();ctx.moveTo(x-dx/2,y-dy/2);ctx.lineTo(x+dx/2,y+dy/2);ctx.moveTo(x+dx/2-dx*.4-dy*.25,y+dy/2-dy*.4+dx*.25);ctx.lineTo(x+dx/2,y+dy/2);ctx.lineTo(x+dx/2-dx*.4+dy*.25,y+dy/2-dy*.4-dx*.25);ctx.stroke();
        }
        ctx.strokeStyle='#33434f';ctx.lineWidth=2;ctx.beginPath();
        const stride=Math.max(1,Math.floor(data.records.length/5000));
        for(let i=0;i<data.records.length;i+=stride){const p=data.records[i];if(i===0)ctx.moveTo(a.X(p.x1),a.Y(p.x2));else ctx.lineTo(a.X(p.x1),a.Y(p.x2));}ctx.stroke();
        ctx.fillStyle=COLORS.ink;ctx.beginPath();ctx.arc(a.X(session.state[0]),a.Y(session.state[1]),5,0,2*Math.PI);ctx.fill();
      });
    }
    function draw() {
      updateNumbers(); const data=history();phase(data);
      trace($('states'),data,[{key:'x1',color:COLORS.x1},{key:'x2',color:COLORS.x2,dash:[7,4]}],'state');
      trace($('modes'),data,[{key:'difference',color:COLORS.difference},{key:'sum',color:COLORS.sum,dash:[7,4]}],'mode');
      trace($('input'),data,[{key:'u',color:COLORS.input}],'input u');
    }
    function checked(id,min,max) {const value=Number($(id).value);if(!Number.isFinite(value)||value<min||value>max)throw new Error(`${$(id).labels?.[0]?.textContent||id} must be between ${min} and ${max}.`);return value;}
    function action(fn) {try{fn();}catch(error){setStatus(error.message);$('status').classList.add('error');syncControls();draw();}}
    $('preset').addEventListener('change',()=>action(()=>controller.preset($('preset').value)));
    $('feedback').addEventListener('change',()=>action(()=>controller.setParameters({w:checked('feedback',1.9,2.1)})));
    $('tau').addEventListener('change',()=>action(()=>controller.setParameters({tau:checked('tau',1,100)})));
    $('speed').addEventListener('change',()=>action(()=>controller.setSpeed(Number($('speed').value))));
    $('window').addEventListener('change',()=>action(()=>controller.setWindow(Number($('window').value))));
    $('play').addEventListener('click',()=>action(()=>{controller.toggle();lastFrame=null;}));
    $('restart').addEventListener('click',()=>action(()=>controller.restart()));
    $('positive').addEventListener('click',()=>action(()=>controller.pulse(checked('pulseAmplitude',.1,5),checked('pulseDuration',1,1000))));
    $('negative').addEventListener('click',()=>action(()=>controller.pulse(-checked('pulseAmplitude',.1,5),checked('pulseDuration',1,1000))));
    $('cancelPulse').addEventListener('click',()=>action(()=>controller.inputOff()));
    $('along').addEventListener('click',()=>action(()=>controller.perturb('along',checked('perturbAmount',.01,2))));
    $('across').addEventListener('click',()=>action(()=>controller.perturb('across',checked('perturbAmount',.01,2))));
    $('advanceShort').addEventListener('click',()=>action(()=>controller.advance(100)));
    $('advanceLong').addEventListener('click',()=>action(()=>controller.advance(10000)));
    function save(blob,name) {
      const url=env.URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;link.click();env.setTimeout(()=>env.URL.revokeObjectURL(url),1000);
    }
    $('export').addEventListener('click',()=>action(()=>{save(new env.Blob([controller.toCSV()],{type:'text/csv;charset=utf-8'}),'neural-integrator.csv');setStatus('CSV exported for the visible time window.');}));
    $('snapshot').addEventListener('click',()=>action(()=>{
      draw();const image=document.createElement('canvas');image.width=1200;image.height=1815;const ctx=image.getContext('2d');
      ctx.fillStyle='#f7f4ed';ctx.fillRect(0,0,image.width,image.height);ctx.fillStyle=COLORS.ink;ctx.font='bold 32px system-ui';ctx.fillText('Neural integrator · Feedback & memory',35,48);
      ctx.font='18px system-ui';ctx.fillText(`t = ${duration(session.t)}  |  τ = ${session.params.tau} ms  |  w = ${session.params.w}  |  window = ${duration(controller.windowMs)}`,35,83);
      ctx.fillText(`x₁ = ${number(session.state[0])}, x₂ = ${number(session.state[1])}  |  ${$('regime').textContent}`,35,114);
      let y=145;
      for(const [id,title,height] of [['phase','State space · trajectory; dashed difference / dotted sum',500],['states','Unit states · x₁ solid blue / x₂ dashed orange',320],['modes','Modes · difference solid purple / sum dashed green',300],['input','Opposed input u',240]]) {
        ctx.font='bold 18px system-ui';ctx.fillStyle=COLORS.ink;ctx.fillText(title,35,y+18);ctx.drawImage($(id),35,y+30,1130,height);y+=height+60;
      }
      ctx.font='16px system-ui';ctx.fillText('Illustrative signed-state model. Arbitrary units; time labels show ms or s. No noise or biological fit.',35,1790);
      image.toBlob(blob=>{if(blob)save(blob,'neural-integrator.png');else setStatus('PNG export could not be created.');},'image/png');
      setStatus('PNG snapshot exported without restarting the model.');
    }));
    const observer=env.ResizeObserver?new env.ResizeObserver(()=>draw()):null;canvases.forEach(canvas=>observer?.observe(canvas));
    env.addEventListener('resize',draw);
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&session.running){controller.pause();setStatus('Paused while this tab is in the background.');lastFrame=null;}});
    function frame(now) {
      const priorInput=session.input;
      if(lastFrame!==null)controller.frame(now-lastFrame);
      lastFrame=now;
      if(priorInput!==0&&session.input===0&&!session.safetyStopped)setStatus('Pulse ended. Input is off.');
      if(session.running)draw();
      env.requestAnimationFrame(frame);
    }
    syncControls();draw();env.requestAnimationFrame(frame);
    return {controller,session,draw};
  }
  const api={Controller,PRESETS,boot};
  if(typeof module!=='undefined')module.exports=api;
  root.IntegratorUI=api;
  if(typeof document!=='undefined')boot(document,root);
})(typeof window==='undefined'?globalThis:window);
