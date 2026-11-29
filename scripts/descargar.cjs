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
async function primero(urls){let ult;for(const u of urls){try{return {txt:await bajar(u),u}}catch(e){ult=e}}throw ult}
(async()=>{
  const medios=[];GRUPOS.forEach(g=>g.medios.forEach(m=>medios.push({id:m[0],n:m[1],web:m[2],rss:[].concat(m[3]||[]),tem:g.id==='tem'})));
  const estado={};const cola=medios.slice();
  async function trabajador(){while(cola.length){const m=cola.shift();const at=Date.now();
    try{
      let res,via='';
      try{res=await primero(m.rss)}catch(e){res=await primero([gnews(dominio(m.web),m.id==='reuters',m.tem?14:2)]);via='google'}
      fs.writeFileSync(path.join(OUT,m.id+'.xml'),res.txt);
      let inter=false;
      if(INTER[m.id]){try{const r2=await primero([INTER[m.id][0],gnews(INTER[m.id][1])]);fs.writeFileSync(path.join(OUT,m.id+'-int.xml'),r2.txt);inter=true}catch(e){}}
      estado[m.id]={ok:true,u:res.u,via,inter,at};
    }catch(e){estado[m.id]={ok:false,err:String(e.message||e).slice(0,80),at}}
    console.log((estado[m.id].ok?'✓':'✗'),m.n,estado[m.id].via||'',estado[m.id].err||'');
  }}
  await Promise.all(Array.from({length:8},trabajador));
  fs.writeFileSync(path.join(OUT,'estado.json'),JSON.stringify(estado));
  const ok=Object.values(estado).filter(e=>e.ok).length;console.log(`${ok}/${medios.length} medios`);
})();
