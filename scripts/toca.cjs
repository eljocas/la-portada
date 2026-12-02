// Decide si toca publicar una edición. GitHub retrasa o se salta a menudo las tareas
// programadas, así que se intenta cada hora y se publica la edición pendiente:
// la más reciente de las 6:00 o las 17:00 (hora de Madrid) que aún no esté publicada.
const fs=require('fs');
const ADELANTO=25*60e3; // se puede preparar hasta 25 min antes de la hora
function offsetMadrid(d){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(d).map(x=>[x.type,x.value]));
  return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second)-d.getTime()}
function horaMadrid(diasAtras,h){const ahora=new Date();const off=offsetMadrid(ahora);const loc=new Date(ahora.getTime()+off);
  const t=Date.UTC(loc.getUTCFullYear(),loc.getUTCMonth(),loc.getUTCDate()-diasAtras,h,0,0)-off;return t}
(async()=>{
  const ahora=Date.now();
  const huecos=[[horaMadrid(1,17),'tarde'],[horaMadrid(0,6),'mañana'],[horaMadrid(0,17),'tarde']].filter(([t])=>t<=ahora+ADELANTO);
  const [hueco,nombre]=huecos[huecos.length-1];
  let at=0;try{const r=await fetch('https://eljocas.github.io/la-portada/feeds/edicion.json?'+ahora);if(r.ok)at=(await r.json()).at||0}catch(e){}
  const toca=at<hueco-ADELANTO-5*60e3;
  console.log(`Edición pendiente: ${nombre} (${new Date(hueco).toISOString()}); última publicada: ${at?new Date(at).toISOString():'ninguna'} → ${toca?'publicar':'nada que hacer'}`);
  const out=process.env.GITHUB_OUTPUT;if(out)fs.appendFileSync(out,`salta=${toca?0:1}\nnombre=${nombre}\n`);
})();
