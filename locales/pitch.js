const pitch=document.querySelector('#pitch'),pitchKey='flight-lab.pitch.v1';
const pitchSign=()=>pitch.value==='reverse'?-1:1;
function directions(str){
  const intro = lang==='ja'?'Expert 操作で F-22A などの PSM 対応機を選びます。500 km/h 未満まで減速し、スティックを中央に戻して両トリガーを離します。両方を同時に押し、一拍待ってからスティックを{up}。':'Use Expert controls and a PSM-capable aircraft such as the F-22A. Slow below 500 km/h, centre the stick and release both triggers. Press both together, wait a beat, then {up}.';
  const result=str.replaceAll('{psm}',intro).replaceAll('{up}',tr(pitchSign()<0?'向上推杆':'向下拉杆')).replaceAll('{down}',tr(pitchSign()<0?'向下拉杆':'向上推杆'));
  return lang==="en" ? result.replace(/^[a-z]/,c=>c.toUpperCase()) : result;
}
function initPitch(update){
  const link=document.querySelector('a[href*="index.html"],a[href*="flight-pair.html"]');
  function sync(){
    link.hash='pitch='+pitch.value;
    document.querySelector('#mapping').textContent=directions(tr('正飞时，{up}抬头，{down}低头。'))+(lang==='en'?' ':'');
    update();
  }
  function save(){try{localStorage.setItem(pitchKey,pitch.value)}catch{}sync()}
  function restore(){
    try{const saved=localStorage.getItem(pitchKey);if(saved==='normal'||saved==='reverse')pitch.value=saved}catch{}
    sync()
  }
  const param=new URLSearchParams(location.hash.slice(1)).get('pitch');
  if(param==='normal'||param==='reverse'){
    pitch.value=param;save();
    try{history.replaceState(history.state,'',location.href.split('#')[0])}catch{}
  }else restore();
  pitch.onchange=save;
  addEventListener('flightlanguage',sync);
  addEventListener('storage',ev=>{if(ev.key===pitchKey)restore()});
  addEventListener('pageshow',ev=>{if(ev.persisted)restore()})
}
