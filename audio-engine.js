// DALZON CITY — original procedural audio engine (no external copyrighted tracks).
export function createAudioEngine() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let ctx = null, master = null, ambience = null, engineOsc = null, engineGain = null;
  let enabled = true, started = false, unlocked = false, noiseSource = null, musicNodes = [];
  const now = () => ctx ? ctx.currentTime : 0;
  function ensure() {
    if (!AudioCtx || !unlocked) return false;
    if (!ctx) {
      try { ctx = new AudioCtx(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); }
      catch (error) { ctx = null; master = null; return false; }
    }
    return true;
  }
  function tone(freq, duration, type='sine', volume=0.08, endFreq=null) {
    if (!enabled || !ensure()) return;
    const t = now(), osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq), t + duration);
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(volume,t+0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+duration);
    osc.connect(gain); gain.connect(master); osc.start(t); osc.stop(t+duration+0.04);
  }
  function startBed() {
    if (started || !ensure() || !enabled) return;
    started = true;
    // Soft original ambient city texture.
    const length = ctx.sampleRate * 2, buffer = ctx.createBuffer(1,length,ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i=0;i<length;i++) data[i]=(Math.random()*2-1)*0.22;
    noiseSource = ctx.createBufferSource(); noiseSource.buffer=buffer; noiseSource.loop=true;
    const filter=ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=420;
    const bedGain=ctx.createGain(); bedGain.gain.value=0.035;
    noiseSource.connect(filter); filter.connect(bedGain); bedGain.connect(master); noiseSource.start();
    // Quiet, original two-note atmospheric pad.
    [110,164.81].forEach((hz,i)=>{
      const osc=ctx.createOscillator(), gain=ctx.createGain();
      osc.type='sine'; osc.frequency.value=hz; gain.gain.value=i===0?0.018:0.009;
      osc.connect(gain); gain.connect(master); osc.start(); musicNodes.push(osc,gain);
    });
  }
  function stopBed() {
    if (noiseSource) { try { noiseSource.stop(); } catch {} noiseSource=null; }
    musicNodes.forEach(n=>{try{n.stop?.()}catch{}});
    musicNodes=[]; started=false;
  }
  function unlock() {
    unlocked = true;
    if (!ensure()) return;
    if (ctx.state==='suspended') ctx.resume().catch(()=>{});
    if (enabled) startBed();
    tone(520,.07,'triangle',.035,760);
  }
  function setEnabled(value) {
    enabled=!!value;
    if (!enabled) { stopBed(); if (engineGain) engineGain.gain.setTargetAtTime(0,now(),.08); }
    else if (ctx && ctx.state==='running') startBed();
  }
  function ui(){ tone(620,.055,'sine',.045,880); }
  function missionStart(){ tone(392,.12,'triangle',.07,523); setTimeout(()=>tone(523,.16,'triangle',.06,784),110); }
  function missionComplete(){ [523,659,784].forEach((n,i)=>setTimeout(()=>tone(n,.24,'sine',.07,n*1.15),i*125)); }
  function dialogue(){ tone(440,.07,'sine',.025,520); }
  function setVehicle(speed=0) {
    if (!enabled || !ctx || !master) return;
    const level=Math.min(1,Math.abs(speed)/34);
    if (!engineOsc) {
      engineOsc=ctx.createOscillator(); engineGain=ctx.createGain();
      engineOsc.type='sawtooth'; engineOsc.frequency.value=55; engineGain.gain.value=0;
      const filter=ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=260;
      engineOsc.connect(filter); filter.connect(engineGain); engineGain.connect(master); engineOsc.start();
    }
    engineOsc.frequency.setTargetAtTime(48+level*92,now(),.08);
    engineGain.gain.setTargetAtTime(speed?0.018+level*.055:0,now(),.12);
  }
  let stepClock=0;
  function setWalking(active,dt=0) {
    if (!enabled || !active || !ctx || !master) { stepClock=0; return; }
    stepClock+=dt;
    if (stepClock>.48) { stepClock=0; tone(95,.045,'sine',.018,65); }
  }
  return { unlock, setEnabled, ui, missionStart, missionComplete, dialogue, setVehicle, setWalking };
}
