// Para publicaciones que no son una edición nueva (cambios de código): copia la
// edición ya publicada para que la portada no cambie hasta la siguiente edición.
const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'site/feeds';const PAGINA='https://eljocas.github.io/la-portada/feeds/';
async function bajar(f,obligatorio){const r=await fetch(PAGINA+f+'?'+Date.now());if(!r.ok){if(obligatorio)throw new Error(f+': '+r.status);return}
  fs.writeFileSync(path.join(OUT,f),Buffer.from(await r.arrayBuffer()))}
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  await bajar('edicion.json',true);await bajar('estado.json',true);await bajar('imagenes.json',false);
  const estado=JSON.parse(fs.readFileSync(path.join(OUT,'estado.json'),'utf8'));
  const files=[];for(const [id,e] of Object.entries(estado)){if(!e.ok)continue;files.push(id+'.xml');if(e.inter)files.push(id+'-int.xml')}
  const cola=files.slice();await Promise.all(Array.from({length:8},async()=>{while(cola.length)await bajar(cola.shift(),true)}));
  console.log(`Edición conservada: ${files.length} archivos`);
})().catch(e=>{console.error('No se pudo conservar la edición:',e.message);process.exit(1)});
