// Descarga los RSS de todos los medios para la versión web (la ejecuta GitHub cada 30 min).
// Guarda cada RSS en site/feeds/<id>.xml y su sección de Internacional en <id>-int.xml.
const fs=require('fs');const path=require('path');
const {GRUPOS,INTER}=require('../www/medios.js');
const OUT=process.argv[2]||'site/feeds';fs.mkdirSync(OUT,{recursive:true});
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const gnews=(ruta,ingles,dias)=>`https://news.google.com/rss/search?q=${encodeURIComponent('site:'+ruta)}+when:${dias||2}d&hl=${ingles?'en-US&gl=US&ceid=US:en':'es&gl=ES&ceid=ES:es'}`;
const dominio=w=>w.replace(/^https?:\/\//,'').replace(/^www\./,'');
async function bajar(url){
  const c=new AbortController();const t=setTimeout(()=>c.abort(),20000);
  try{
    const r=await fetch(url,{signal:c.signal,redirect:'follow',headers:{'User-Agent':UA,'Accept':'application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.9, */*;q=0.8','Accept-Language':'es-ES,es;q=0.9'}});
    if(!r.ok)throw new Error('Error '+r.status);
    const buf=Buffer.from(await r.arrayBuffer());
    let txt=buf.toString('utf8');
    const enc=(txt.slice(0,200).match(/encoding=["']([^"']+)/i)||[])[1];
    if(enc&&/iso-8859-1|latin1|windows-1252/i.test(enc))txt=new TextDecoder('windows-1252').decode(buf).replace(/encoding=["'][^"']+["']/i,'encoding="utf-8"');
    if(!/<(item|entry)[\s>]/i.test(txt))throw new Error('No es un RSS');
    return txt;
  }finally{clearTimeout(t)}
}
const PAGINA='https://eljocas.github.io/la-portada/';
async function texto(url,ms=10000,max=400000){
  const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);
  try{const r=await fetch(url,{signal:c.signal,redirect:'follow',headers:{'User-Agent':UA,'Accept':'text/html,application/xhtml+xml,*/*;q=0.8','Accept-Language':'es-ES,es;q=0.9'}});
    if(!r.ok)throw new Error('Error '+r.status);const b=Buffer.from(await r.arrayBuffer());return {html:b.subarray(0,max).toString('utf8'),url:r.url}}
  finally{clearTimeout(t)}
}
// Busca el RSS que la propia web anuncia en su portada (<link rel="alternate" type="application/rss+xml">)
async function descubrir(web){
  const {html,url}=await texto('https://'+web.replace(/^https?:\/\//,''));
  const urls=[...html.matchAll(/<link[^>]+type=["']application\/(?:rss|atom)\+xml["'][^>]*>/gi)].map(m=>(m[0].match(/href=["']([^"']+)["']/i)||[])[1]).filter(Boolean)
    .map(h=>new URL(h.replace(/&amp;/g,'&'),url).href).filter(h=>!/comments|comentarios/i.test(h));
  if(!urls.length)throw new Error('Sin RSS anunciado');
  return primero(urls.slice(0,4));
}
// Imagen principal de una noticia (og:image o twitter:image)
async function ogImagen(link){
  const {html,url}=await texto(link,8000,250000);
  const m=html.match(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/i)||html.match(/<meta[^>]+content=["'][^"']+["'][^>]+(?:property|name)=["']og:image["'][^>]*>/i);
  if(!m)return null;const c=(m[0].match(/content=["']([^"']+)["']/i)||[])[1];if(!c)return null;
  const u=new URL(c.replace(/&amp;/g,'&'),url).href;return /^https:/.test(u)?u:u.replace(/^http:/,'https:');
}
function itemsSinImagen(xml){
  return [...xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)].map(m=>m[0]).filter(it=>!/<media:(content|thumbnail)|<enclosure[^>]+(image|\.jpe?g|\.png|\.webp)|<img\s|<image>|rel=["']enclosure/i.test(it.replace(/&lt;img/gi,'<img ')))
    .map(it=>{let l=(it.match(/<link>([\s\S]*?)<\/link>/i)||[])[1]||(it.match(/<link[^>]+href=["']([^"']+)["']/i)||[])[1]||'';return l.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&amp;/g,'&').trim()}).filter(l=>/^https?:/.test(l));
}
async function primero(urls){let ult;for(const u of urls){try{return {txt:await bajar(u),u}}catch(e){ult=e}}throw ult}
(async()=>{
  const medios=[];GRUPOS.forEach(g=>g.medios.forEach(m=>medios.push({id:m[0],n:m[1],web:m[2],rss:[].concat(m[3]||[]),tem:g.id==='tem'})));
  const estado={};const cola=medios.slice();const sinImg=[];
  async function trabajador(){while(cola.length){const m=cola.shift();const at=Date.now();
    try{
      let res,via='';
      try{res=await primero(m.rss)}catch(e){try{res=await descubrir(m.web);via='web'}catch(e2){res=await primero([gnews(dominio(m.web),m.id==='reuters',m.tem?14:2)]);via='google'}}
      fs.writeFileSync(path.join(OUT,m.id+'.xml'),res.txt);
      let inter=false;
      if(INTER[m.id]){try{const r2=await primero([INTER[m.id][0],gnews(INTER[m.id][1])]);fs.writeFileSync(path.join(OUT,m.id+'-int.xml'),r2.txt);inter=true}catch(e){}}
      estado[m.id]={ok:true,u:res.u,via:via==='google'?'google':'',inter,at};
      if(via!=='google'){sinImg.push(...itemsSinImagen(res.txt).slice(0,25));if(inter)sinImg.push(...itemsSinImagen(fs.readFileSync(path.join(OUT,m.id+'-int.xml'),'utf8')).slice(0,15))}
    }catch(e){estado[m.id]={ok:false,err:String(e.message||e).slice(0,80),at}}
    console.log((estado[m.id].ok?'✓':'✗'),m.n,estado[m.id].via||'',estado[m.id].err||'');
  }}
  await Promise.all(Array.from({length:8},trabajador));
  fs.writeFileSync(path.join(OUT,'estado.json'),JSON.stringify(estado));
  const h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',hour12:false}).format(new Date());
  fs.writeFileSync(path.join(OUT,'edicion.json'),JSON.stringify({at:Date.now(),nombre:process.env.EDICION||(h<12?'mañana':'tarde')}));
  // imágenes de las noticias cuyo RSS no trae foto; reutiliza las de la publicación anterior
  let prev={};try{const r=await fetch(PAGINA+'feeds/imagenes.json?'+Date.now());if(r.ok)prev=await r.json()}catch(e){}
  const imgs={};const pend=[...new Set(sinImg)].filter(l=>{if(l in prev){imgs[l]=prev[l];return false}return true});
  let hechas=0;
  async function tImg(){while(pend.length){const l=pend.shift();try{imgs[l]=await ogImagen(l)}catch(e){imgs[l]=null}hechas++}}
  await Promise.all(Array.from({length:12},tImg));
  // también se guardan las que no tienen imagen (null) para no volver a consultarlas
  fs.writeFileSync(path.join(OUT,'imagenes.json'),JSON.stringify(imgs));
  console.log(`imágenes: ${Object.values(imgs).filter(Boolean).length} de ${Object.keys(imgs).length} sin foto en el RSS (${hechas} consultadas ahora)`);
  const ok=Object.values(estado).filter(e=>e.ok).length;console.log(`${ok}/${medios.length} medios`);
})();
