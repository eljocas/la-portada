// Lista de medios y sus RSS (la usan la app y el script que descarga los RSS para la web)
// ---------- Medios: [id, nombre, web, RSS, sesgo MBFC, puntuación exacta, rigor, nota/tema] ----------
var GRUPOS=[
 {id:'nac',nombre:'Nacionales',medios:[
  ['elpais','El País','elpais.com','https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada','LC',null,'H'],
  ['elmundo','El Mundo','elmundo.es','https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml','RC',2.8,'MF'],
  ['eldiario','elDiario.es','eldiario.es','https://www.eldiario.es/rss/','LC',null,'H'],
  ['abc','ABC','abc.es','https://www.abc.es/rss/2.0/portada/','RC',null,'H'],
  ['vanguardia','La Vanguardia','lavanguardia.com','https://www.lavanguardia.com/rss/home.xml','LC',-3.0,'H'],
  ['publico','Público','publico.es',['https://www.publico.es/rss/','https://www.publico.es/rss/portada'],'LC',-4.7,'H'],
  ['elespanol','El Español','elespanol.com','https://www.elespanol.com/rss/','RC',null,'MF'],
  ['eldebate','El Debate','eldebate.com','https://www.eldebate.com/rss/home.xml','R',null,'MF'],
  ['libertad','Libertad Digital','libertaddigital.com','https://feeds2.feedburner.com/libertaddigital/portada','R',6.6,'MF'],
  ['okdiario','OKdiario','okdiario.com','https://okdiario.com/feed','R',8.0,'M','MBFC lo clasifica como fuente cuestionable'],
  ['20min','20minutos','20minutos.es','https://www.20minutos.es/rss/'],
  ['confi','El Confidencial','elconfidencial.com','https://rss.elconfidencial.com/espana/'],
  ['rtve','RTVE','rtve.es','https://api2.rtve.es/rss/temas_noticias.xml'],
  ['larazon','La Razón','larazon.es',['https://www.larazon.es/arc/outboundfeeds/rss/?outputType=xml','https://www.larazon.es/rss/portada.xml']],
  ['infolibre','infoLibre','infolibre.es','https://www.infolibre.es/rss/'],
  ['periodico','El Periódico','elperiodico.com','https://www.elperiodico.com/es/rss/rss_portada.xml'],
  ['ser','Cadena SER','cadenaser.com',['https://cadenaser.com/arc/outboundfeeds/rss/?outputType=xml','https://cadenaser.com/feed/']],
  ['cope','COPE','cope.es','https://www.cope.es/api/es/news/rss.xml'],
  ['objective','The Objective','theobjective.com','https://theobjective.com/feed/']]},
 {id:'agv',nombre:'Agencias y verificadores',medios:[
  ['efe','Agencia EFE','efe.com',['https://efe.com/feed/','https://efe.com/espana/feed/'],'C',null,'H'],
  ['europapress','Europa Press','europapress.es','https://www.europapress.es/rss/rss.aspx','C',null,'H'],
  ['newtral','Newtral','newtral.es','https://www.newtral.es/feed/','C',-1.6,'H'],
  ['maldita','Maldita.es','maldita.es','https://maldita.es/feed/','C',null,'H']]},
 {id:'bal',nombre:'Mallorca y Baleares',medios:[
  ['eldiariobal','elDiario.es Illes Balears','eldiario.es/illes-balears',['https://www.eldiario.es/rss/illes-balears/'],'LC',null,'H','Valoración de elDiario.es'],
  ['elmundobal','El Mundo Baleares','elmundo.es/baleares',['https://estaticos.elmundo.es/elmundo/rss/baleares.xml','https://e00-elmundo.uecdn.es/elmundo/rss/baleares.xml'],'RC',2.8,'MF','Valoración de El Mundo'],
  ['epbal','Europa Press Illes Balears','europapress.es/illes-balears',['https://www.europapress.es/rss/rss.aspx?ch=00294'],'C',null,'H','Valoración de Europa Press'],
  ['dm','Diario de Mallorca','diariodemallorca.es','https://www.diariodemallorca.es/rss/'],
  ['uh','Última Hora','ultimahora.es',['https://www.ultimahora.es/rss/portada.xml','https://www.ultimahora.es/rss/']],
  ['ara','Ara Balears','arabalears.cat','https://www.arabalears.cat/rss/'],
  ['ib3','IB3 Notícies','ib3.org','https://ib3.org/feed'],
  ['md','Mallorcadiario','mallorcadiario.com','https://www.mallorcadiario.com/rss/'],
  ['dbal','dBalears','dbalears.cat',['https://www.dbalears.cat/feed/','https://www.dbalears.cat/rss/']],
  ['cronica','Crónica Balear','cronicabalear.es','https://www.cronicabalear.es/feed/'],
  ['menorca','Menorca','menorca.info','https://www.menorca.info/rss/'],
  ['pdi','Periódico de Ibiza','periodicodeibiza.es','https://www.periodicodeibiza.es/rss/'],
  ['ddi','Diario de Ibiza','diariodeibiza.es','https://www.diariodeibiza.es/rss/'],
  ['mdb','Majorca Daily Bulletin','majorcadailybulletin.com','https://www.majorcadailybulletin.com/rss/']]},
 {id:'int',nombre:'Internacionales (BBC News, Guardian, NYT y Reuters en inglés)',medios:[
  ['bbcmundo','BBC Mundo','bbc.com/mundo','https://feeds.bbci.co.uk/mundo/rss.xml','C',1.5,'MF','Valoración de la BBC en conjunto'],
  ['france24','France 24 en español','france24.com/es','https://www.france24.com/es/rss','C',-1.75,'H','Valoración de France 24 en conjunto'],
  ['dw','DW en español','dw.com/es',['https://rss.dw.com/rdf/rss-sp-all','https://rss.dw.com/xml/rss-sp-all'],'LC',null,'H','Valoración de DW en conjunto'],
  ['bbc','BBC News','bbc.com/news','https://feeds.bbci.co.uk/news/world/rss.xml','C',1.5,'MF'],
  ['guardian','The Guardian','theguardian.com','https://www.theguardian.com/world/rss','LC',-3.6,'H'],
  ['lemonde','Le Monde','lemonde.fr','https://www.lemonde.fr/rss/une.xml','LC',-3.4,'H'],
  ['reuters','Reuters','reuters.com',[],'C',null,'VH','Sin RSS propio: llega a través de Google Noticias'],
  ['nyt','The New York Times','nytimes.com','https://rss.nytimes.com/services/xml/rss/nyt/World.xml','LC',null,'H'],
  ['corriere','Corriere della Sera','corriere.it','https://xml2.corriereobjects.it/rss/homepage.xml','C',null,'H']]},
 {id:'tem',nombre:'Temáticos',medios:[
  ['xataka','Xataka','xataka.com','https://www.xataka.com/feedburner.xml',,,,'tecnología'],
  ['genbeta','Genbeta','genbeta.com','https://www.genbeta.com/feedburner.xml',,,,'tecnología'],
  ['hipertextual','Hipertextual','hipertextual.com','https://hipertextual.com/feed',,,,'tecnología'],
  ['sinc','Agencia SINC','agenciasinc.es','https://www.agenciasinc.es/rss',,,,'ciencia'],
  ['cultural','El Cultural','elcultural.com',['https://www.elcultural.com/rss','https://www.elcultural.com/rss.xml'],,,,'cultura'],
  ['jotdown','Jot Down','jotdown.es','https://www.jotdown.es/feed/',,,,'cultura'],
  ['mondo','Mondo Sonoro','mondosonoro.com','https://www.mondosonoro.com/feed/',,,,'música'],
  ['rockdelux','Rockdelux','rockdelux.com','https://www.rockdelux.com/rss',,,,'música'],
  ['jenesaispop','Jenesaispop','jenesaispop.com','https://jenesaispop.com/feed/',,,,'música'],
  ['archdaily','ArchDaily','archdaily.com',['https://feeds.feedburner.com/Archdaily','https://www.archdaily.com/feed'],,,,'arquitectura'],
  ['plataforma','Plataforma Arquitectura','plataformaarquitectura.cl','https://www.plataformaarquitectura.cl/cl/feed',,,,'arquitectura'],
  ['metalocus','Metalocus','metalocus.es','https://www.metalocus.es/es/rss.xml',,,,'arquitectura']]}
];
// secciones de Internacional de los diarios nacionales
var INTER={
  elpais:['https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/internacional/portada','elpais.com/internacional'],
  elmundo:['https://estaticos.elmundo.es/elmundo/rss/internacional.xml','elmundo.es/internacional'],
  eldiario:['https://www.eldiario.es/rss/internacional/','eldiario.es/internacional'],
  abc:['https://www.abc.es/rss/2.0/internacional/','abc.es/internacional'],
  vanguardia:['https://www.lavanguardia.com/rss/internacional.xml','lavanguardia.com/internacional'],
  publico:['https://www.publico.es/rss/internacional','publico.es/internacional'],
  '20min':['https://www.20minutos.es/rss/internacional/','20minutos.es/internacional'],
  confi:['https://rss.elconfidencial.com/mundo/','elconfidencial.com/mundo'],
  rtve:['https://api2.rtve.es/rss/temas_internacional.xml','rtve.es/noticias'],
  periodico:['https://www.elperiodico.com/es/rss/internacional/rss.xml','elperiodico.com/es/internacional'],
  europapress:['https://www.europapress.es/rss/rss.aspx?ch=00069','europapress.es/internacional'],
  efe:['https://efe.com/mundo/feed/','efe.com/mundo']
};
// Confianza del público en cada marca (% que se fía), Digital News Report España 2026 (Univ. de Navarra / Reuters Institute)
var CONF={rtve:52,ser:51,elpais:49,elmundo:47,abc:45,eldiario:42,'20min':41,confi:39,okdiario:35};
// Idioma de cada medio (los que no aparecen, español)
var LANG={ara:'ca',dbal:'ca',ib3:'ca',bbc:'en',guardian:'en',nyt:'en',reuters:'en',mdb:'en',archdaily:'en',lemonde:'fr',corriere:'it'};
// Fecha de la última revisión de MBFC que hemos podido comprobar
var MBFC_FECHA={elpais:'enero de 2025',eldiario:'enero de 2025',abc:'diciembre de 2024',vanguardia:'febrero de 2026',eldebate:'septiembre de 2026'};
if(typeof module!=='undefined')module.exports={GRUPOS,INTER};
