'use strict';
const $=s=>document.querySelector(s);
const icon=(n,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const SERVICES=[
 {id:'representacio',n:'01',icon:'doc',t:'Representació institucional',d:'Enfortim el teixit associatiu del territori i establim lligams de col·laboració amb administracions públiques i organitzacions privades.',group:'Estratègia, territori i innovació',points:['Representació del sector davant les administracions','Espais de diàleg i participació territorial','Aliances amb organitzacions privades i públiques']},
 {id:'economics',n:'02',icon:'doc',t:'Serveis econòmics, financers i administratius',d:'Gestió comptable, pressupostària i administrativa rigorosa per garantir la sostenibilitat i transparència de cada projecte social.',group:'Gestió operativa, economia i tecnologia',points:['Comptabilitat i gestió pressupostària','Justificació de subvencions i transparència','Suport administratiu integral']},
 {id:'assessorament',n:'03',icon:'net',t:'Assessorament tècnic',d:'Dissenyem solucions innovadores i pròximes al territori per assolir els objectius dels programes i millorar l\u2019atenció directa.',group:'Estratègia, territori i innovació',points:['Disseny i avaluació de programes socials','Plans d\u2019igualtat i polítiques transversals','Innovació i millora contínua dels serveis']},
 {id:'rrhh',n:'04',icon:'net',t:'Recursos humans',d:'Cuidem els equips professionals com a actiu clau perquè els projectes funcionin amb el màxim nivell de qualitat per a les persones ateses.',group:'Persones, qualitat i comunicació',points:['Selecció i acollida de professionals','Formació i desenvolupament dels equips','Benestar i cura de les persones treballadores']},
 {id:'qualitat',n:'05',icon:'check',t:'Qualitat, innovació i RSC',d:'Impulsem la millora contínua i aportem idees originals per donar resposta a les necessitats emergents de les persones i del sector.',group:'Persones, qualitat i comunicació',points:['Sistemes de qualitat i millora contínua','Responsabilitat social corporativa','Innovació social aplicada']},
 {id:'economia',n:'06',icon:'net',t:'Economia social',d:'Assessorem i desenvolupem projectes d\u2019economia social arrelats al territori, sostenibles amb l\u2019entorn i generadors d\u2019ocupació de qualitat.',group:'Estratègia, territori i innovació',points:['Creació i consolidació d\u2019empreses d\u2019inserció','Projectes arrelats al territori','Ocupació de qualitat per a col·lectius vulnerables']},
 {id:'generals',n:'07',icon:'doc',t:'Serveis generals',d:'Suport a la contractació i gestió de serveis generals, espais i subministraments necessaris per al funcionament diari de les entitats.',group:'Gestió operativa, economia i tecnologia',points:['Gestió d\u2019espais i instal·lacions compartides','Contractació de serveis i subministraments','Manteniment de la seu social']},
 {id:'comunicacio',n:'08',icon:'send',t:'Comunicació',d:'Fomentem la comunicació interna i externa, el disseny i la creació de continguts digitals i impresos per visibilitzar la tasca social.',group:'Persones, qualitat i comunicació',points:['Comunicació interna i externa','Continguts digitals i impresos','Visibilització de la tasca social']},
 {id:'tic',n:'09',icon:'search',t:'Informàtica i tecnologia',d:'Informatització, interconnexió i centralització segura de la informació per donar resposta eficaç a la gestió dels recursos.',group:'Gestió operativa, economia i tecnologia',points:['Sistemes d\u2019informació segurs i interconnectats','Suport tecnològic a les entitats','Transformació digital del sector']}
];
const GROUPS=['Estratègia, territori i innovació','Persones, qualitat i comunicació','Gestió operativa, economia i tecnologia'];

const ENTITATS=[
 {logo:'assets/logos/merce-fontanilles.png',t:'Fundació Mercè Fontanilles',type:'Fundació',dom:'mercefontanilles.org',d:'Serveis socials, educatius i d\u2019inserció laboral per a joves, famílies i col·lectius en situació de vulnerabilitat.'},
 {logo:'assets/logos/ciutat-i-valors.png',t:'Fundació Ciutat i Valors',type:'Fundació',dom:'ciutativalors.org',d:'Projectes de cohesió ciutadana, acció comunitària i foment del civisme i els valors democràtics.'},
 {logo:'assets/logos/persona-i-valors.png',t:'Fundació Persona i Valors',type:'Fundació',dom:'personaivalors.org',d:'Atenció centrada en la persona, suport a l\u2019autonomia personal i programes d\u2019acompanyament vital.'},
 {logo:'assets/logos/antonio-jimenez.png',t:'Fundació Antonio Jiménez',type:'Fundació',dom:'antoniojimenez.cat',d:'Formació professional, orientació laboral i capacitació per millorar l\u2019ocupabilitat de les persones.'},
 {logo:'assets/logos/comunitat-i-valors.png',t:'Fundació Comunitat i Valors',type:'Fundació',dom:'comunitativalors.org',d:'Desenvolupament comunitari, mediació i dinamització d\u2019espais veïnals i participatius.'},
 {logo:'assets/logos/art-integrat.png',t:'Art Integrat',type:'Empresa d\u2019inserció',dom:'artintegrat.org',d:'Empresa d\u2019inserció dedicada a serveis professionals i a la creació de llocs de treball inclusius.'},
 {logo:'assets/logos/oscobe.png',t:'Fundació Oscobe',type:'Fundació',dom:'oscobe.com',d:'Suport educatiu, atenció a la infància i adolescència i programes d\u2019acció social.'},
 {logo:'assets/logos/brot-serveis.png',t:'Brot Serveis Integrals',type:'Empresa d\u2019inserció',dom:'brotserveisintegrals.org',d:'Serveis integrals de manteniment, neteja i jardineria amb itineraris d\u2019inserció sociolaboral.'},
 {logo:'assets/logos/casal-amic.png',t:'Fundació Casal Amic',type:'Fundació',dom:'casalamic.org',d:'Acompanyament a persones grans, atenció a la dependència i prevenció de la solitud no volguda.'},
 {logo:'assets/logos/cerca.png',t:'Fundació Cerca',type:'Fundació',dom:'fundaciocerca.org',d:'Programes d\u2019habitatge social, inclusió residencial i suport a persones en situació de sense llar.'},
 {logo:'assets/logos/observatori.png',t:'Observatori del Tercer Sector',type:'Fundació',dom:'observatoritercersector.org',d:'Centre de recerca i coneixement especialitzat en les organitzacions no lucratives i l\u2019impacte social.'},
 {logo:'assets/logos/brot-del-sud.png',t:'Obre\u2019t Ebre - Brot del Sud',type:'Associació',dom:'obretebre.org',d:'Projecte d\u2019agricultura ecològica, inserció laboral i desenvolupament rural sostenible a les Terres de l\u2019Ebre.'}
];

const NEWS=[
 {id:'diversitat',short:'Dia de la Diversitat Cultural',cat:'Equip i cultura',date:'22 maig 2026',img:'assets/news-diversitat-v2.jpg',t:'Celebrem el Dia de la Diversitat Cultural amb una dinàmica gastronòmica d’equip',d:'Una jornada per posar en valor la diversitat cultural com a element essencial per al diàleg, la convivència, la inclusió i el desenvolupament sostenible en el nostre dia a dia.',ds:'Una jornada per posar en valor la diversitat cultural com a element essencial per al diàleg, la convivència i la inclusió.',lead:'Una jornada per compartir, escoltar i posar en valor la diversitat cultural com a element essencial per al diàleg, la convivència, la inclusió i el desenvolupament sostenible en el nostre dia a dia.',body:[
 'L’equip de Sinergia Social ha celebrat el Dia de la Diversitat Cultural amb una dinàmica gastronòmica compartida, en què cada persona ha aportat un plat representatiu de la seva cultura d’origen i n’ha explicat la història, els ingredients i les tradicions que l’envolten.',
 'Més enllà de la celebració, la jornada ha estat un espai de trobada per conèixer-nos millor, conversar sense presses i reconèixer les trajectòries diverses que conviuen cada dia als nostres equips i a les entitats de la xarxa.',
 'La diversitat cultural forma part de la quotidianitat de les nostres organitzacions: és present en les persones que atenem, en els equips professionals i en les comunitats on treballem. Reconèixer-la i valorar-la és el primer pas per oferir una atenció respectuosa, propera i ajustada a cada realitat.'],
 sections:[
  {h:'La gastronomia com a punt de trobada',ps:[
   'Compartir taula és un llenguatge universal. Al voltant de cada plat han aparegut receptes familiars, celebracions, maneres d’acollir i records que parlen de qui som i d’on venim. La cuina ens ha permès acostar-nos a altres cultures des de la curiositat i el respecte, sense prejudicis.',
   'La dinàmica també ha servit per descobrir punts en comú: ingredients que es repeteixen en tradicions molt allunyades, plats de festa que s’assemblen entre països i el valor compartit de reunir-se al voltant del menjar per celebrar la vida en comunitat.']},
  {h:'Una diversitat que enriqueix la nostra feina',ps:[
   'Els equips diversos aporten mirades, experiències i sensibilitats diferents que ens ajuden a comprendre millor les necessitats de les persones i a dissenyar respostes més encertades. Aquesta riquesa és un actiu per a les entitats membre i per al conjunt del tercer sector.',
   'El compromís amb la inclusió no es limita a una jornada assenyalada. Es treballa cada dia en el llenguatge que fem servir, en l’accessibilitat dels nostres serveis, en la participació de totes les veus i en la igualtat d’oportunitats dins i fora de les organitzacions.']}],
 close:[
  'Volem agrair a totes les persones participants els plats, les històries i el bon ambient compartits durant la jornada.',
  'Continuarem impulsant espais de trobada i reconeixement mutu com aquest, perquè la convivència es construeix dia a dia, també al voltant d’una taula.']},
 {id:'igualtat',short:'Plans d’Igualtat',cat:'Igualtat',date:'12 maig 2026',img:'assets/news-igualtat-v2.jpg',t:'Sinergia Social impulsa la renovació dels Plans d’Igualtat de les entitats membre',d:'Coordinem i gestionem polítiques transversals per promoure entorns laborals més equitatius i compromesos amb la igualtat d’oportunitats.',lead:'La coordinadora reforça el compromís amb l’equitat i la igualtat d’oportunitats als entorns laborals de les organitzacions adherides.',body:[
 'Des de l’Associació Coordinadora Sinergia Social s’està impulsant l’actualització dels Plans d’Igualtat de les diferents entitats membre, en el marc del desenvolupament de les polítiques transversals de l’organització.',
 'L’Associació Coordinadora Sinergia Social té l’encàrrec de coordinar i gestionar aquestes polítiques transversals, amb l’objectiu de promoure entorns laborals més equitatius, inclusius i compromesos amb la igualtat d’oportunitats entre dones i homes.',
 'Un Pla d’Igualtat és molt més que un document formal: és una eina de treball que parteix d’una diagnosi de la situació de cada entitat, defineix objectius i mesures concretes i estableix mecanismes de seguiment per comprovar que els avenços es mantenen en el temps.'],
 sections:[
  {h:'Renovació recent a les entitats membre',ps:[
   'En matèria d’igualtat, recentment s’han renovat els Plans d’Igualtat de les entitats Fundació Mercè Fontanilles, Fundació Ciutat i Valors i altres organitzacions de la xarxa, incorporant mesures concretes en selecció, conciliació, formació i prevenció de l’assetjament.',
   'Cada renovació s’ha treballat de manera participativa, escoltant els equips i detectant les barreres que encara poden dificultar la igualtat real en l’accés, la promoció i les condicions de treball. A partir d’aquesta diagnosi, cada entitat prioritza les accions que millor responen a la seva realitat.']},
  {h:'Mesures que arriben al dia a dia',ps:[
   'Entre les línies de treball habituals hi ha els processos de selecció i promoció amb criteris transparents, les mesures de conciliació i corresponsabilitat, la formació i sensibilització de les plantilles i els protocols clars de prevenció i actuació davant de qualsevol situació d’assetjament.',
   'El seguiment periòdic dels plans permet revisar les mesures, valorar-ne l’impacte i ajustar-les quan cal. Aquesta revisió constant és clau perquè la igualtat no quedi en una declaració d’intencions, sinó que es tradueixi en millores visibles en el dia a dia dels equips.']}],
 close:[
  'Aquesta tasca reflecteix la voluntat compartida d’avançar cap a una gestió de persones basada en la transparència, la responsabilitat social i la millora contínua.',
  'Des de la coordinadora continuarem acompanyant les entitats membre en aquest procés i fomentant l’intercanvi de bones pràctiques entre organitzacions de la xarxa.']},
 {id:'mwc',short:'Mobile World Congress 2026',cat:'Innovació',date:'10 març 2026',img:'assets/news-mwc-v2.jpg',t:'Mobile World Congress 2026: la tecnologia com a oportunitat',d:'Compartir dades per multiplicar l’impacte social a la jornada organitzada per m4Social i la Taula del Tercer Sector.',lead:'La tecnologia pot ser una gran aliada del tercer sector quan es posa al servei de les persones, de les dades compartides i de decisions més ben fonamentades.',body:[
 'Sinergia Social ha participat en la jornada del Mobile World Congress 2026 dedicada a la tecnologia social, organitzada per m4Social i la Taula del Tercer Sector.',
 'La trobada ha reunit entitats socials, administracions i professionals de la innovació per compartir reptes i oportunitats de la transformació digital aplicada al sector social, un àmbit en plena evolució que demana criteris compartits i mirada de llarg recorregut.',
 'Un dels missatges centrals de la jornada ha estat clar: la tecnologia no és una finalitat en si mateixa, sinó una eina per millorar l’atenció a les persones, fer més eficient la gestió de les entitats i multiplicar l’impacte social de cada projecte.'],
 sections:[
  {h:'Compartir dades per multiplicar l’impacte',ps:[
   'Les dades, ben gestionades, ens ajuden a entendre millor les necessitats del territori, detectar tendències, avaluar resultats i coordinar respostes entre organitzacions. Quan les entitats comparteixen informació amb criteris comuns, l’impacte de cadascuna es multiplica.',
   'Aquest intercanvi, però, només és possible amb garanties: qualitat de les dades, seguretat dels sistemes i respecte absolut per la privadesa de les persones ateses. La confiança és la base sobre la qual es construeix qualsevol projecte de dades al tercer sector.']},
  {h:'Innovació amb mirada social',ps:[
   'Les eines digitals poden reduir tasques repetitives i administratives i alliberar temps dels equips per dedicar-lo a allò que més importa: l’acompanyament i l’atenció directa a les persones.',
   'Alhora, la innovació ha de tenir en compte la bretxa digital. L’accessibilitat de les eines, la formació dels equips i el suport a les persones usuàries són imprescindibles perquè la transformació digital no deixi ningú enrere.']}],
 close:[
  'La jornada ha reforçat una convicció compartida per les entitats participants: el futur del tercer sector passa per una tecnologia responsable, oberta i pensada des de les necessitats reals de les persones.',
  'Des de Sinergia Social continuarem treballant en la transformació digital de les entitats membre, impulsant una innovació propera al territori i al servei de la cohesió social.']},
 {id:'infancia',short:'Protecció de la infància',cat:'Infància',date:'11 febrer 2026',img:'assets/news-infancia-v2.jpg',t:'Compromesos amb la protecció i el bon tracte de la infància i l’adolescència de la FEDAIA',d:'Ens sumem al manifest impulsat per FEDAIA per una societat que cuida, escolta i garanteix el bon tracte.',lead:'Ens sumem al manifest impulsat per la FEDAIA per una societat que cuida, escolta i garanteix el bon tracte a la infància i l’adolescència.',body:[
 'Sinergia Social s’ha sumat al manifest impulsat per la FEDAIA per la protecció i el bon tracte de la infància i l’adolescència, reafirmant el compromís de les entitats de la xarxa amb els drets dels infants i els adolescents.',
 'Els infants i adolescents són subjectes de drets, amb veu pròpia. Escoltar-los i tenir en compte la seva opinió en les decisions que els afecten no és només una obligació, sinó una manera de construir serveis i comunitats més justes i més properes a la seva realitat.',
 'El bon tracte va molt més enllà de l’absència de violència: significa entorns segurs, vincles afectius estables, respecte per cada etapa del creixement i oportunitats reals per desenvolupar-se amb plenitud.'],
 sections:[
  {h:'Una responsabilitat compartida',ps:[
   'La protecció de la infància és una responsabilitat compartida entre administracions, entitats, professionals, famílies i el conjunt de la comunitat. Cap agent pot garantir-la en solitari: cal coordinació, recursos i una mirada comuna.',
   'La prevenció, la detecció precoç i l’actuació coordinada davant de situacions de risc són peces clau d’aquest compromís, juntament amb la formació continuada dels equips que treballen cada dia amb infants, adolescents i famílies.']},
  {h:'Escoltar per cuidar millor',ps:[
   'Promoure la participació dels infants i adolescents en el disseny dels serveis i els espais que utilitzen millora les respostes que els oferim. Preguntar, escoltar i tenir en compte les seves opinions, d’acord amb la seva edat i maduresa, és part essencial del bon tracte.',
   'També ho és fomentar una cultura del bon tracte dins de les organitzacions: llenguatge respectuós, espais segurs i canals de confiança perquè qualsevol infant o adolescent pugui expressar com se sent i demanar ajuda quan la necessiti.']}],
 close:[
  'Amb l’adhesió a aquest manifest, Sinergia Social i les seves entitats membre reafirmen el seu compromís amb una infància i una adolescència protegides, escoltades i respectades.',
  'Continuarem treballant al costat de la FEDAIA i del conjunt del sector perquè créixer amb seguretat, afecte i oportunitats sigui una realitat per a tots els infants i adolescents.']},
 {id:'ocupacio',short:'Inserció laboral de joves',cat:'Ocupació',date:'27 gener 2026',img:'assets/news-ocupacio-v2.jpg',t:'Sinergia Social impulsa la inserció laboral de joves a través del programa Garantia Juvenil del SOC',d:'Contractes formatius de dotze mesos per afavorir l’ocupabilitat juvenil en un entorn laboral real.',lead:'Contractes formatius de dotze mesos per afavorir l’ocupabilitat juvenil en un entorn laboral real, amb acompanyament i aprenentatge continu.',body:[
 'A través del programa Garantia Juvenil del SOC, les entitats de la xarxa de Sinergia Social ofereixen contractes formatius de dotze mesos a persones joves que volen fer el pas cap al món laboral.',
 'La primera experiència professional és un moment clau en la trajectòria de qualsevol jove. Fer-la en un entorn real, amb tasques i responsabilitats de debò i formant part d’un equip, aporta una base sòlida per al futur laboral.',
 'L’objectiu és afavorir l’ocupabilitat juvenil combinant l’aprenentatge pràctic amb l’adquisició d’hàbits de treball, competències transversals i la confiança necessària per afrontar nous reptes professionals.'],
 sections:[
  {h:'Aprendre treballant, amb acompanyament',ps:[
   'Cada contracte formatiu s’acompanya d’un itinerari d’aprenentatge, amb persones referents als equips que fan el seguiment del procés, defineixen objectius i ofereixen espais de revisió i suport al llarg dels dotze mesos.',
   'Treballar en una organització social permet, a més, conèixer de primera mà el funcionament del tercer sector: els seus valors, el treball en equip i l’atenció a les persones com a eix central de l’activitat.']},
  {h:'Ocupabilitat i futur professional',ps:[
   'L’experiència adquirida millora el currículum de les persones joves participants, però el seu valor va més enllà: ajuda a descobrir interessos i capacitats, a orientar les decisions formatives i laborals i a construir un projecte professional propi.',
   'Impulsar la inserció laboral juvenil és també una inversió en la comunitat. Cada jove que accedeix a una oportunitat de qualitat guanya autonomia i capacitat de participació en la societat.']}],
 close:[
  'Volem agrair la confiança de les persones joves participants i el compromís dels equips de les entitats que les acullen i les acompanyen en aquest itinerari.',
  'Des de Sinergia Social continuarem impulsant oportunitats d’ocupació de qualitat i itineraris d’inserció arrelats al territori, en col·laboració amb les administracions i el teixit social.']},
 {id:'ia',short:'IA en el dia a dia',cat:'Innovació',date:'14 octubre 2025',img:'assets/news-ia-v2.jpg',t:'6 TIPS d’or per integrar la IA en el dia a dia, a la feina',d:'Recomanacions pràctiques per definir el context, l’objectiu i els criteris d’èxit en l’ús quotidià d’eines d’intel·ligència artificial.',lead:'Recomanacions pràctiques per definir el context, l’objectiu i els criteris d’èxit en l’ús quotidià d’eines d’intel·ligència artificial als equips de les entitats.',body:[
 'La intel·ligència artificial ja forma part del dia a dia de molts equips: ajuda a redactar textos, resumir documents, organitzar idees o preparar materials de treball en molt menys temps.',
 'Aquesta oportunitat, però, demana criteri. Les eines d’IA són un suport per a la feina professional, no un substitut del judici de les persones ni de la relació directa amb les persones que atenem.',
 'Per treure’n el màxim profit amb seguretat, compartim sis consells pràctics que poden ajudar els equips de les entitats membre a integrar la IA en la seva rutina de treball.'],
 sections:[
  {h:'Sis consells per començar amb bon peu',ps:[
   '<ul><li><strong>1. Defineix l’objectiu.</strong> Abans de començar, tingues clar què vols aconseguir, per a qui és el resultat i en quin format el necessites.</li><li><strong>2. Dona context.</strong> Explica la situació, el to que busques i els límits de la tasca. Com més context útil, millor resposta.</li><li><strong>3. Sigues concret.</strong> Fes instruccions clares, posa exemples i indica els criteris de qualitat que ha de complir el resultat.</li><li><strong>4. Revisa sempre.</strong> Contrasta les dades, corregeix els errors i adapta el llenguatge. La responsabilitat final és sempre de la persona.</li><li><strong>5. Protegeix la privadesa.</strong> No introdueixis mai informació personal o confidencial de les persones ateses ni de l’organització.</li><li><strong>6. Aprèn de cada ús.</strong> Desa les instruccions que funcionen i comparteix les bones pràctiques amb la resta de l’equip.</li></ul>',
   'Aquests petits hàbits marquen la diferència entre provar una eina de manera puntual i integrar-la de veritat en el flux de treball, amb resultats útils i controlats.']},
  {h:'Criteri, seguretat i impacte real',ps:[
   'El temps que la IA estalvia en tasques mecàniques o repetitives es pot dedicar a allò que aporta més valor: l’acompanyament a les persones, la coordinació entre equips i la millora dels serveis.',
   'Alhora, cal tenir presents la transparència, els possibles biaixos de les eines i l’accessibilitat dels continguts generats. Les decisions importants continuen sent responsabilitat de les persones professionals.']}],
 close:[
  'La innovació només té sentit quan millora la feina dels equips i l’atenció a les persones. Aquest és el criteri que ha de guiar qualsevol ús de la intel·ligència artificial al tercer sector.',
  'Des de Sinergia Social continuarem acompanyant les entitats membre en la seva transformació digital, amb formació i criteris compartits per a un ús responsable de la tecnologia.']}
];

const VALORS=[
 ['Compromís i responsabilitat social','Implicació activa amb les persones, les entitats i les comunitats amb qui treballem cada dia.'],
 ['Innovació social','Aportem solucions i metodologies noves per respondre a les necessitats socials emergents.'],
 ['Treball en xarxa i comunitari','Sumem esforços entre organitzacions per multiplicar la cohesió social al territori.'],
 ['Diàleg i participació','Fomentem l\u2019escolta activa i la participació de tots els agents en la transformació social.'],
 ['Inclusió','Impulsem la igualtat d\u2019oportunitats perquè totes les persones formin part activa de la societat.'],
 ['Transparència','Comuniquem de manera clara, directa i accessible la nostra gestió, memòries i resultats.'],
 ['Millora contínua','Avaluem i perfeccionem constantment els processos per assegurar la màxima qualitat dels serveis.']
];

let entFilter='Totes', entQuery='', contactTopic='';

const serviceCard=(s,link)=>`<button class="card" data-service="${s.id}" aria-label="${s.t}">
  <span class="card-top"><span class="icon-box">${icon(s.icon)}</span><span class="num">${s.n}</span></span>
  <h3>${s.t}</h3><p>${s.d}</p><span class="link-red">${link} ${icon('arrow')}</span></button>`;

const newsCard=(n,variant='grid')=>`<button class="card news-card news-${variant}" data-news="${n.id}" aria-label="${n.t}">
  <img src="${n.img}" alt="" loading="lazy" decoding="async"><span class="news-body">
  <span class="meta"><span class="cat ${n.cat==='Equip i cultura'?'':'grey-cat'}">${n.cat}</span><span>${n.date}</span></span>
  <h3>${n.t}</h3>${variant==='side'?'':`<p>${variant==='grid'?(n.ds||n.d):n.d}</p>`}<span class="link-red">Llegeix més ${icon('arrow')}</span></span></button>`;

const crumbs=(...items)=>`<div class="wrap"><nav class="crumbs" aria-label="Ruta"><button data-go="inici">Inici</button>${items.map(i=>`<span aria-hidden="true">›</span>${i.go?`<button data-go="${i.go}">${i.t}</button>`:`<b aria-current="page">${i.t}</b>`}`).join('')}</nav></div>`;

const cta=`<section class="cta"><div class="wrap cta-grid">
  <div><h2>Construïm oportunitats plegats.</h2>
  <p>Si representes una entitat social, una administració pública o vols col·laborar amb els nostres projectes, parlem-ne.</p>
  <div class="hero-btns"><button class="btn btn-white" data-go="contacte">Contacta amb nosaltres ${icon('arrow')}</button>
  <button class="btn btn-outline-w" data-go="contacte" data-topic="Borsa de treball">Borsa de treball</button></div></div>
  <div class="cta-card"><h3>Centre de gestió - ACSS</h3>
    <div class="line">${icon('pin')}<span>Carrer de Trajà, 14 (Interior)<br>Accés: Parc de la Font Florida · 08004 Barcelona</span></div>
    <div class="line">${icon('phone')}<span>93 268 22 22</span></div>
    <div class="line">${icon('mail')}<span>sinergia@sinergia.org</span></div></div>
</div></section>`;

const VIEWS={
inici:()=>`
<section class="hero"><div class="wrap hero-grid">
  <div><span class="pill"><i></i>Associació Coordinadora del Tercer Sector</span>
    <h1>Més de 30 anys connectant persones, entitats i oportunitats.</h1>
    <p class="lead">Donem suport a les organitzacions del tercer sector per impulsar projectes que transformen la societat.</p>
    <div class="hero-btns"><button class="btn btn-red" data-go="coordinadora">Descobreix què fem ${icon('arrow')}</button>
    <button class="btn btn-ghost" data-go="serveis">Els nostres serveis</button></div></div>
  <div class="hero-photo"><img src="assets/hero-v2.jpg" alt="Equip de Sinergia Social treballant en xarxa">
    <div class="hero-badge"><span class="icon-box">${icon('net')}</span><span><b>12 entitats en xarxa</b><span>Suport integral a Catalunya</span></span></div></div>
</div></section>

<section class="grey"><div class="wrap split">
  <div class="photo"><img src="assets/quisom-v2.jpg" alt="Professionals de Sinergia Social en una sessió de treball" style="aspect-ratio:1.65"></div>
  <div><p class="eyebrow">Qui som?</p><h2>Sumem esforços per generar un impacte real.</h2>
    <p class="quote">Sinergia Social és una associació coordinadora d\u2019entitats que neix amb la missió de donar suport estratègic, tècnic i organitzatiu a organitzacions dedicades als diferents àmbits del benestar i l\u2019interès general.</p>
    <p class="muted">Acompanyem les entitats que treballen directament amb les persones en serveis socials, ocupació, atenció a la dependència, educació, salut, habitatge i medi ambient, cercant sempre la col·laboració amb les administracions públiques i la cooperació amb la iniciativa privada.</p>
    <div class="hero-btns"><button class="link-red" data-go="coordinadora" data-anchor="missio">Coneix la nostra missió i valors ${icon('arrow')}</button>
    <button class="link-red" style="color:var(--ink)" data-toast="Memòries anuals: prototip de demostració">${icon('doc')} Memòries anuals</button></div></div>
</div></section>

<section><div class="wrap">
  <div class="head-row"><div><p class="eyebrow">Acompanyament, gestió i suport</p>
    <h2>Nou àrees de serveis per enfortir les entitats socials.</h2></div>
    <p>Centralitzem recursos especialitzats perquè cada entitat membre pugui centrar la seva energia en l\u2019atenció directa a les persones.</p></div>
  <div class="grid-3">${SERVICES.map(s=>serviceCard(s,'Descobreix més')).join('')}</div>
</div></section>

<section class="pink-sec"><div class="wrap">
  <div class="head-row"><div><p class="eyebrow">Xarxa d\u2019entitats adherides</p>
    <h2>Una xarxa sòlida de fundacions, associacions i empreses d\u2019inserció.</h2></div>
    <p>Cada entitat membre manté la seva autonomia i arrelament territorial mentre comparteix recursos i coneixement a través de la coordinadora.</p></div>
  <div class="grid-4">${ENTITATS.map(e=>`<button class="card ent-home" data-go="entitats" aria-label="${e.t}">
    <span class="ent-logo"><img src="${e.logo}" alt="Logo ${e.t}" loading="lazy"></span>
    <p class="type">${e.type}</p><h3>${e.t.replace(/^Fundació /,'')}</h3><p class="dom">${e.dom}</p></button>`).join('')}</div>
</div></section>

<section><div class="wrap split" style="align-items:start">
  <div><p class="eyebrow">Valors i impacte social</p><h2>Compartim horitzons, compartim recursos.</h2>
    <p class="muted">Els nostres valors guien cada decisió tècnica i organitzativa al costat de les entitats socials i les persones ateses.</p>
    <div class="photo" style="margin-top:28px"><img src="assets/valors-v2.jpg" alt="Treball comunitari en xarxa" style="aspect-ratio:1.71"></div></div>
  <div class="rows">${VALORS.map((v,i)=>`<div class="row"><span class="n">0${i+1}</span><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('')}</div>
</div></section>

<section class="grey"><div class="wrap">
  <div class="head-row" style="align-items:end"><div><p class="eyebrow">Actualitat</p><h2>Últimes notícies i iniciatives.</h2></div>
    <p class="news-all"><button class="link-red" data-go="actualitat">Tota l\u2019actualitat ${icon('arrow')}</button></p></div>
  <div class="news-feat">${newsCard(NEWS[0],'feat')}<div class="news-side">${newsCard(NEWS[1],'side')}${newsCard(NEWS[2],'side')}</div></div>
</div></section>
${cta}`,

coordinadora:()=>`
${crumbs({t:'La Coordinadora'})}
<section class="page-head" style="border:0;padding-top:36px"><div class="wrap split">
  <div><span class="pill">Qui som · Missió, visió i valors</span>
    <h1>Més de 30 anys enfortint el tercer sector social.</h1>
    <p class="lead">Sinergia Social neix amb la missió de donar suport tècnic i organitzatiu a entitats dedicades als diferents àmbits del benestar i l\u2019interès general, sumant esforços entre la iniciativa pública i la privada.</p></div>
  <div class="photo"><img src="assets/coordinadora-v2.jpg" alt="Equip de la coordinadora treballant" style="aspect-ratio:1.55"></div>
</div></section>
<section id="missio" style="padding-top:20px"><div class="wrap grid-3">
  <div class="card"><p class="eyebrow">01 · Propòsit</p><h3 style="font-size:22px">Missió</h3>
    <p>Donar suport estratègic, tècnic i organitzatiu a les entitats membres perquè puguin oferir serveis d\u2019alta qualitat en àmbits socials, laborals, educatius, sanitaris i comunitaris.</p></div>
  <div class="card"><p class="eyebrow">02 · Horitzó</p><h3 style="font-size:22px">Visió</h3>
    <p>Ser una xarxa coordinadora de referència a Catalunya, reconeguda per la seva professionalitat, innovació social, transparència i capacitat de generar oportunitats reals.</p></div>
  <div class="card"><p class="eyebrow">03 · Compromís</p><h3 style="font-size:22px">Agenda 2030 i Transparència</h3>
    <p>Impulsem polítiques transversals d\u2019igualtat, sostenibilitat i bon govern, alineades amb els Objectius de Desenvolupament Sostenible i el Canal Ètic.</p></div>
</div></section>
<section class="pink-sec" id="historia"><div class="wrap split" style="align-items:start">
  <div><p class="eyebrow">Història i trajectòria</p><h2>Tres dècades de treball en xarxa i compromís social.</h2>
    <p class="muted">Al llarg de la nostra trajectòria hem consolidat un model de gestió compartida que permet a fundacions, associacions i empreses d\u2019inserció créixer amb estabilitat.</p></div>
  <div class="rows">
    <div class="row"><span class="n" style="grid-column:1/3">Orígens</span><div><h3>Naixement de la coordinadora</h3><p>Inici de la col·laboració entre entitats socials per compartir serveis tècnics, administratius i de gestió.</p></div></div>
    <div class="row"><span class="n" style="grid-column:1/3">Consolidació</span><div><h3>Ampliació territorial i sectorial</h3><p>Incorporació de fundacions i empreses d\u2019inserció dedicades a l\u2019ocupació, la infància, la dependència i l\u2019economia social.</p></div></div>
    <div class="row"><span class="n" style="grid-column:1/3">Actualitat</span><div><h3>Transformació digital i polítiques transversals</h3><p>Impuls dels Plans d\u2019Igualtat, l\u2019Agenda 2030 i la innovació tecnològica al servei de les entitats membre.</p></div></div>
  </div>
</div></section>
<section id="equip"><div class="wrap">
  <div class="head-row"><div><p class="eyebrow">Equip i bon govern</p><h2>Professionals al servei de les entitats.</h2></div>
    <p style="text-align:right"><button class="link-red" data-go="entitats">Explora la xarxa d\u2019entitats membres ${icon('arrow')}</button></p></div>
  <div class="grid-3">
    <div class="card grey-panel" style="background:var(--grey)"><h3>Àrea de Direcció i Coordinació</h3><p>Representació institucional, estratègia compartida i desenvolupament de polítiques transversals.</p></div>
    <div class="card" style="background:var(--grey)"><h3>Àrea Tècnica, Qualitat i Persones</h3><p>Assessorament tècnic, gestió de recursos humans, Plans d\u2019Igualtat, innovació i RSC.</p></div>
    <div class="card" style="background:var(--grey)"><h3>Àrea Econòmica, TIC i Serveis</h3><p>Gestió financera, informàtica, comunicació i manteniment de les instal·lacions de la seu social.</p></div>
  </div>
</div></section>`,

serveis:()=>`
${crumbs({t:'Serveis'})}
<section class="page-head" style="padding-top:36px"><div class="wrap">
  <span class="pill">Acompanyament, gestió i suport</span>
  <h1>Serveis a les entitats socials.</h1>
  <p class="lead">Oferim nou àrees de suport estratègic, tècnic i organitzatiu perquè les organitzacions membres guanyin solidesa, eficiència i capacitat d\u2019impacte.</p>
</div></section>
<section id="serveis-grid" style="padding-top:56px"><div class="wrap">
  ${GROUPS.map(g=>`<div class="head-row" style="margin:44px 0 26px;align-items:end"><h2 style="font-size:29px;margin:0">${g}</h2><p style="text-align:right">3 àrees de servei</p></div>
  <div class="grid-3">${SERVICES.filter(s=>s.group===g).map(s=>serviceCard(s,'Veure el servei')).join('')}</div>`).join('')}
</div></section>
<section class="pink-sec"><div class="wrap split">
  <div><p class="eyebrow">Instal·lacions de la seu social</p>
    <h2>Un espai compartit per a les entitats del tercer sector.</h2>
    <p class="muted">El Centre de gestió al Carrer de Trajà, 14 (Barcelona) disposa de despatxos, sales de reunions, aules de formació i espais de treball compartit dissenyats per afavorir la col·laboració entre entitats.</p>
    <button class="btn btn-red" data-go="contacte" data-topic="Informació d'espais">Sol·licita informació d\u2019espais ${icon('arrow')}</button></div>
  <div class="photo"><img src="assets/seu-v2.jpg" alt="Seu social de Sinergia Social" style="aspect-ratio:1.67"></div>
</div></section>`,

servei:(s)=>`
${crumbs({t:'Serveis',go:'serveis'},{t:s.t})}
<section class="page-head" style="padding-top:36px"><div class="wrap service-hero">
  <div><span class="pill">${s.group}</span><h1>${s.t}</h1><p class="lead">${s.d}</p>
    <div class="hero-btns"><button class="btn btn-red" data-go="contacte" data-topic="${s.t}">Sol·licita aquest servei ${icon('arrow')}</button>
    <button class="btn btn-ghost" data-go="serveis">Tots els serveis</button></div></div>
  <div class="card" style="padding:36px"><span class="icon-box" style="width:56px;height:56px">${icon(s.icon)}</span>
    <h3 style="font-size:22px">Què inclou</h3>
    <ul class="checks">${s.points.map(p=>`<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
    <p class="muted" style="margin:0">Servei disponible per a les entitats membre de la xarxa Sinergia Social.</p></div>
</div></section>
<section><div class="wrap">
  <p class="eyebrow">Altres serveis</p><h2>Continua explorant</h2>
  <div class="grid-3" style="margin-top:36px">${SERVICES.filter(x=>x.id!==s.id).slice(0,3).map(x=>serviceCard(x,'Veure el servei')).join('')}</div>
</div></section>
${cta}`,

entitats:()=>`
${crumbs({t:'Entitats membres'})}
<section class="page-head pink" style="padding-top:36px"><div class="wrap">
  <h1>Entitats adherides<br>a Sinergia Social.</h1>
  <p class="lead">Una xarxa de fundacions, associacions i empreses d\u2019inserció que treballen arreu del territori per a la inclusió, l\u2019ocupació i el benestar de les persones.</p>
</div></section>
<section style="padding-top:48px"><div class="wrap">
  <div class="filters" role="group" aria-label="Filtra per tipus d'entitat">
    ${['Totes','Fundació','Empresa d\u2019inserció','Associació'].map(f=>{
      const count=f==='Totes'?ENTITATS.length:ENTITATS.filter(e=>e.type===f).length;
      const label=f==='Totes'?'Totes':f==='Fundació'?'Fundacions':f==='Associació'?'Associacions':'Empreses d\u2019inserció';
      return `<button class="chip ${entFilter===f?'on':''}" data-entfilter="${f}" aria-pressed="${entFilter===f}">${label} (${count})</button>`}).join('')}
    <label class="search">${icon('search')}<input id="entSearch" type="search" placeholder="Cerca per nom..." value="${entQuery}" aria-label="Cerca entitats per nom"></label>
  </div>
  <div class="grid-3" id="entGrid"></div>
</div></section>`,

actualitat:()=>`
${crumbs({t:'Actualitat'})}
<section class="page-head" style="padding-top:36px"><div class="wrap">
  <h1>Actualitat i iniciatives.</h1>
  <p class="lead">Notícies, projectes compartits i activitats de Sinergia Social i les seves entitats membre.</p>
</div></section>
<section class="news-sec"><div class="wrap">
  <div class="grid-3 news-grid">${NEWS.map(n=>newsCard(n,'grid')).join('')}</div>
</div></section>`,

noticia:(n)=>`
${crumbs({t:'Actualitat',go:'actualitat'},{t:n.short||n.cat})}
<section class="article-sec"><div class="wrap"><div class="article">
  <div class="photo"><img src="${n.img}" alt="" decoding="async"></div>
  <div class="article-text">
  <div class="meta"><span class="cat ${n.cat==='Equip i cultura'?'':'grey-cat'}">${n.cat}</span><span>${n.date}</span></div>
  <h1>${n.t}</h1>
  <p class="lead">${n.lead||n.d}</p>
  <div class="article-body">
  ${n.body.map(p=>p.startsWith('<')?p:`<p>${p}</p>`).join('')}
  ${(n.sections||[]).map(s=>`<h2>${s.h}</h2>${s.ps.map(p=>p.startsWith('<')?p:`<p>${p}</p>`).join('')}`).join('')}
  ${n.close?`<div class="article-close">${n.close.map(p=>`<p>${p}</p>`).join('')}</div>`:''}
  <button class="link-red back-link" data-go="actualitat"><span aria-hidden="true">←</span> Torna a Actualitat</button>
  </div>
  </div>
</div></div></section>
<section class="grey related-sec"><div class="wrap">
  <h2>Notícies relacionades</h2>
  <div class="related">${NEWS.filter(x=>x.id!==n.id).slice(0,2).map(x=>`
    <button class="rel-card" data-news="${x.id}" aria-label="${x.t}"><img src="${x.img}" alt="" loading="lazy" decoding="async">
    <span class="news-body"><span class="meta"><span>${x.date}</span></span><h3>${x.t}</h3>
    <span class="link-red">Llegeix més ${icon('arrow')}</span></span></button>`).join('')}</div>
</div></section>`,

contacte:()=>`
${crumbs({t:'Contacte'})}
<section class="page-head" style="padding-top:36px"><div class="wrap">
  <h1>Construïm oportunitats plegats.</h1>
  <p class="lead">Posa\u2019t en contacte amb l\u2019equip de Sinergia Social per a consultes institucionals, suport a entitats o informació sobre la nostra borsa de treball.</p>
</div></section>
<section style="padding-top:56px"><div class="wrap form-grid">
  <div class="panel" id="formPanel">
    <h2 style="font-size:27px">Envia\u2019ns un missatge</h2>
    <p class="muted">Els camps marcats amb * són obligatoris.</p>
    <form id="contactForm" novalidate>
      <div class="two">
        <div class="field"><label for="f-name">Nom i cognoms *</label>
          <input id="f-name" autocomplete="name" placeholder="Escriu el teu nom"><p class="err">Escriu el teu nom.</p></div>
        <div class="field"><label for="f-mail">Correu electrònic *</label>
          <input id="f-mail" type="email" autocomplete="email" placeholder="nom@entitat.org"><p class="err">Escriu un correu vàlid.</p></div>
      </div>
      <div class="field"><label for="f-org">Entitat o organització (opcional)</label>
        <input id="f-org" placeholder="Nom de l'entitat o administració"></div>
      <div class="field"><label for="f-topic">Motiu de la consulta</label>
        <select id="f-topic">${['Consulta general','Assessorament tècnic','Borsa de treball','Informació d\u2019espais','Butlletí informatiu',...SERVICES.map(s=>s.t).filter(t=>t!=='Assessorament tècnic')].map(t=>`<option ${contactTopic===t?'selected':''}>${t}</option>`).join('')}</select></div>
      <div class="field"><label for="f-msg">Missatge *</label>
        <textarea id="f-msg" rows="5" placeholder="Explica'ns en què et podem ajudar..."></textarea><p class="err">Escriu el teu missatge.</p></div>
      <label class="check"><input type="checkbox" id="f-priv"><span>He llegit i accepto la política de privacitat de l\u2019Associació Coordinadora Sinergia Social. *</span></label>
      <p class="err" id="privErr">Cal acceptar la política de privacitat.</p>
      <button class="btn btn-red" type="submit">Envia la consulta ${icon('send')}</button>
      <p class="caption">Prototip de demostració: el formulari no envia ni recull cap dada.</p>
    </form>
  </div>
  <div>
    <div class="panel grey-panel">
      <h2 style="font-size:24px">Ubicació de la seu social</h2>
      <p class="eyebrow" style="margin:0">Centre de gestió - ACSS</p>
      <div class="info-line">${icon('pin')}<span>Carrer de Trajà, 14 (Interior)<br>Accés: Parc de la Font Florida<br>08004 Barcelona</span></div>
      <div class="info-line">${icon('phone')}<span>93 268 22 22</span></div>
      <div class="info-line">${icon('mail')}<span>sinergia@sinergia.org</span></div>
    </div>
    <div class="photo" style="margin-top:22px"><img src="assets/seu-v2.jpg" alt="Seu social de Sinergia Social" style="aspect-ratio:1.67"></div>
    <p class="caption">Accés pel Parc de la Font Florida · Districte de Sants-Montjuïc, Barcelona.</p>
  </div>
</div></section>`,

butlleti:()=>`
${crumbs({t:'Butlletí'})}
<section class="page-head pink" style="padding-top:36px"><div class="wrap">
  <span class="pill">Butlletí informatiu</span>
  <h1>Rep l\u2019actualitat del tercer sector.</h1>
  <p class="lead">Notícies, iniciatives i recursos de Sinergia Social i les seves entitats membre, directament al teu correu.</p>
</div></section>
<section style="padding-top:56px"><div class="wrap form-grid">
  <div class="panel" id="formPanel">
    <h2 style="font-size:27px">Subscriu-t\u2019hi</h2>
    <p class="muted">Els camps marcats amb * són obligatoris.</p>
    <form id="newsForm" novalidate>
      <div class="field"><label for="n-name">Nom i cognoms *</label>
        <input id="n-name" autocomplete="name" placeholder="Escriu el teu nom"><p class="err">Escriu el teu nom.</p></div>
      <div class="field"><label for="n-mail">Correu electrònic *</label>
        <input id="n-mail" type="email" autocomplete="email" placeholder="nom@entitat.org"><p class="err">Escriu un correu vàlid.</p></div>
      <label class="check"><input type="checkbox" id="n-priv"><span>He llegit i accepto la política de privacitat de l\u2019Associació Coordinadora Sinergia Social. *</span></label>
      <p class="err" id="privErr">Cal acceptar la política de privacitat.</p>
      <button class="btn btn-red" type="submit">Subscriu-me ${icon('send')}</button>
      <p class="caption">Prototip de demostració: el formulari no envia ni recull cap dada.</p>
    </form>
  </div>
  <div class="card" style="padding:34px"><span class="icon-box">${icon('mail')}</span>
    <h3 style="font-size:22px">Què hi trobaràs</h3>
    <ul class="checks">
      <li>${icon('check')}<span>Notícies i iniciatives de les entitats membre</span></li>
      <li>${icon('check')}<span>Recursos i serveis de la coordinadora</span></li>
      <li>${icon('check')}<span>Jornades, formacions i oportunitats del sector</span></li>
    </ul>
    <button class="link-red" data-go="actualitat">Veure l\u2019actualitat ${icon('arrow')}</button></div>
</div></section>`
};

const TITLES={inici:'Sinergia Social - Associació Coordinadora del Tercer Sector',coordinadora:'La Coordinadora - Sinergia Social',serveis:'Serveis - Sinergia Social',entitats:'Entitats membres - Sinergia Social',actualitat:'Actualitat - Sinergia Social',contacte:'Contacte - Sinergia Social',butlleti:'Butlletí - Sinergia Social'};

function render(view,arg){
  const main=$('#main');
  main.innerHTML=VIEWS[view](arg);
  document.title=(view==='servei'?arg.t+' - Serveis':view==='noticia'?arg.t:TITLES[view]||TITLES.inici)+(view==='servei'||view==='noticia'?' - Sinergia Social':'');
  const navKey={inici:'',coordinadora:'coordinadora',serveis:'serveis',servei:'serveis',entitats:'entitats',actualitat:'actualitat',noticia:'actualitat',contacte:'',butlleti:'butlleti'}[view];
  document.querySelectorAll('[data-nav]').forEach(b=>{
    b.classList.toggle('active',b.dataset.nav===navKey);
    const navItem=b.closest('.nav-item');if(navItem)navItem.classList.toggle('active',b.dataset.nav===navKey);
    if(b.dataset.nav===navKey)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  $('#mobileNav').hidden=true;$('#burger').setAttribute('aria-expanded','false');
  closeNavDropdowns();pinnedNavItem=null;
  if(view==='entitats')paintEntitats();
  bindForms();
  $('#live').textContent=document.title;
}
function go(view,arg,anchor){
  render(view,arg);
  if(anchor){const el=document.getElementById(anchor);if(el){el.scrollIntoView();return;}}
  window.scrollTo({top:0});
}
function toast(msg){
  const t=$('#toast');t.textContent=msg;t.hidden=false;
  clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3400);
}
function paintEntitats(){
  const q=entQuery.trim().toLowerCase();
  const list=ENTITATS.filter(e=>(entFilter==='Totes'||e.type===entFilter)&&(!q||(e.t+' '+e.dom+' '+e.d).toLowerCase().includes(q)));
  $('#entGrid').innerHTML=list.length?list.map(e=>`<div class="card ent-card">
    <span class="card-top"><span class="ent-logo"><img src="${e.logo}" alt="Logo ${e.t}" loading="lazy"></span>
    <span class="tag ${e.type.includes('inserció')?'ins':''}">${e.type}</span></span>
    <h3 style="margin-top:16px">${e.t}</h3><p>${e.d}</p>
    <button class="link-red" data-toast="${e.dom}: prototip de demostració">${e.dom} ${icon('ext')}</button></div>`).join('')
    :`<div class="empty"><h3>Cap entitat amb aquest criteri</h3><p>Prova amb un altre nom o canvia el filtre.</p>
      <button class="btn btn-ghost" id="entReset">Mostra totes les entitats</button></div>`;
  const r=$('#entReset');if(r)r.onclick=()=>{entFilter='Totes';entQuery='';go('entitats');};
}
function bindForms(){
  const form=document.querySelector('#contactForm,#newsForm');
  if(!form)return;
  form.addEventListener('submit',e=>{
    e.preventDefault();let ok=true,first=null;
    form.querySelectorAll('input:not([type=checkbox]),textarea').forEach(inp=>{
      if(inp.id==='f-org')return;
      const bad=!inp.value.trim()||(inp.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value));
      inp.closest('.field').classList.toggle('invalid',bad);
      if(bad){ok=false;first=first||inp;}
    });
    const priv=form.querySelector('input[type=checkbox]');
    $('#privErr').style.display=priv.checked?'none':'block';
    if(!priv.checked){ok=false;first=first||priv;}
    if(!ok){first.focus();return;}
    const isNews=form.id==='newsForm';
    $('#formPanel').innerHTML=`<div class="success"><span class="icon-box">${icon('check')}</span>
      <div><h2 style="font-size:25px">${isNews?'Subscripció registrada':'Missatge enviat'}</h2>
      <p class="muted" style="margin:0">${isNews?'Gràcies per subscriure\u2019t al butlletí de Sinergia Social.':'Gràcies per escriure\u2019ns. L\u2019equip de Sinergia Social et respondrà tan aviat com sigui possible.'} Recorda que és un prototip: no s\u2019ha enviat ni recollit cap dada.</p>
      <button class="link-red" data-go="inici" style="margin-top:14px">Torna a l\u2019inici ${icon('arrow')}</button></div></div>`;
    $('#live').textContent=isNews?'Subscripció registrada':'Missatge enviat';
  });
}

document.addEventListener('click',e=>{
  const svc=e.target.closest('[data-service]');
  if(svc){go('servei',SERVICES.find(s=>s.id===svc.dataset.service));return;}
  const nw=e.target.closest('[data-news]');
  if(nw){go('noticia',NEWS.find(n=>n.id===nw.dataset.news));return;}
  const ef=e.target.closest('[data-entfilter]');
  if(ef){entFilter=ef.dataset.entfilter;
    document.querySelectorAll('[data-entfilter]').forEach(b=>{b.classList.toggle('on',b===ef);b.setAttribute('aria-pressed',b===ef);});
    paintEntitats();return;}
  const ts=e.target.closest('[data-toast]');
  if(ts){toast(ts.dataset.toast);return;}
  const g=e.target.closest('[data-go]');
  if(g){
    if(g.dataset.filter)entFilter=g.dataset.filter;
    if(g.dataset.topic)contactTopic=g.dataset.topic;
    go(g.dataset.go,null,g.dataset.anchor);
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='entSearch'){entQuery=e.target.value;paintEntitats();}
});
$('#burger').addEventListener('click',()=>{
  const nav=$('#mobileNav');nav.hidden=!nav.hidden;
  $('#burger').setAttribute('aria-expanded',String(!nav.hidden));
  $('#burger').setAttribute('aria-label',nav.hidden?'Obre el menú':'Tanca el menú');
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#mobileNav').hidden){$('#mobileNav').hidden=true;$('#burger').focus();}
});

/* Desktop dropdowns: hover intent with a no-gap bridge (CSS), a close
   delay, click-to-pin on the chevron, and full keyboard support. */
const navItems=[...document.querySelectorAll('.nav-item')];
let pinnedNavItem=null,navCloseTimer=null,suppressNavFocusOpen=false;
function setNavOpen(item,open){
  item.classList.toggle('open',open);
  const toggle=item.querySelector('.nav-toggle');
  if(toggle)toggle.setAttribute('aria-expanded',String(open));
}
function closeNavDropdowns(except=null){
  navItems.forEach(item=>{if(item!==except)setNavOpen(item,false);});
  if(pinnedNavItem&&pinnedNavItem!==except)pinnedNavItem=null;
}
function openNavDropdown(item,pin=false){
  clearTimeout(navCloseTimer);
  closeNavDropdowns(item);
  setNavOpen(item,true);
  pinnedNavItem=pin?item:(pinnedNavItem===item?pinnedNavItem:null);
}
function scheduleNavClose(item){
  clearTimeout(navCloseTimer);
  if(pinnedNavItem===item)return;
  navCloseTimer=setTimeout(()=>{
    if(pinnedNavItem!==item&&!item.contains(document.activeElement))setNavOpen(item,false);
  },420);
}
navItems.forEach(item=>{
  const toggle=item.querySelector('.nav-toggle');
  const dropButtons=[...item.querySelectorAll('.drop button')];
  item.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='touch')openNavDropdown(item,pinnedNavItem===item);
  });
  item.addEventListener('pointerleave',e=>{
    if(e.pointerType!=='touch')scheduleNavClose(item);
  });
  item.addEventListener('focusin',()=>{
    if(suppressNavFocusOpen){suppressNavFocusOpen=false;return;}
    openNavDropdown(item,pinnedNavItem===item);
  });
  item.addEventListener('focusout',e=>{
    if(item.contains(e.relatedTarget))return;
    if(pinnedNavItem===item)pinnedNavItem=null;
    if(item.matches(':hover'))scheduleNavClose(item);else setNavOpen(item,false);
  });
  toggle.addEventListener('click',e=>{
    e.stopPropagation();
    if(item.classList.contains('open')&&pinnedNavItem===item){
      pinnedNavItem=null;setNavOpen(item,false);
    }else openNavDropdown(item,true);
  });
  item.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&item.classList.contains('open')){
      e.preventDefault();pinnedNavItem=null;setNavOpen(item,false);
      suppressNavFocusOpen=document.activeElement!==toggle;toggle.focus();return;
    }
    if(e.key==='ArrowDown'&&(e.target===toggle||e.target.classList.contains('nav-main'))){
      e.preventDefault();openNavDropdown(item,true);
      if(dropButtons[0])dropButtons[0].focus();
      return;
    }
    const idx=dropButtons.indexOf(e.target);
    if(idx<0)return;
    if(e.key==='ArrowDown'){e.preventDefault();dropButtons[(idx+1)%dropButtons.length].focus();}
    else if(e.key==='ArrowUp'){e.preventDefault();dropButtons[(idx-1+dropButtons.length)%dropButtons.length].focus();}
    else if(e.key==='Home'){e.preventDefault();dropButtons[0].focus();}
    else if(e.key==='End'){e.preventDefault();dropButtons[dropButtons.length-1].focus();}
  });
});
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.nav-item')){pinnedNavItem=null;closeNavDropdowns();}
});

render('inici');
