/* ═══════════════ COSTA ATLÁNTICA ═══════════════
   Sitios: Camarones y Palomino (La Guajira), San Jacinto (Bolívar) y Lorica (Córdoba). Cada foto indica su sitio en "place". */
const LUGAR = {
  nombre: "Costa Atlántica", corto: "la Costa Atlántica",
  region: "la costa", hero: "fotos/ramphastos.jpg"
};
const IMG = {}; for (const k of ["flamenco","flamenco2","rynchops","rufescens","thalasseus","pelecanus","pelecanusPL","pelecanus2","nannopterum","nannopterum2","caracara","albaPL","albaPL2","thulaPL","thulaPL3","thulaPL2","ramphastos","ramphastos2","phimosusSJ","myiarchus","bubulcusSJ","sulcirostrisSJ","nuchalis","nuchalis2","melanerpesSJ","machetornisLO","chaunaLO","chaunaLO2","albaLO","albaLO2","albaLO3"]) IMG[k]="fotos/"+k+".jpg";
const CM = "Camarones y Palomino, La Guajira";
const PL = CM;
const SJ = "San Jacinto, Montes de María";
const LO = "Lorica, Córdoba";
const HOME = {name:"Costa Atlántica", lat:11.43, lon:-73.03, when:"", role:"", here:true};
const BIRDS = [
{
  id:"phoenicopterus-ruber", common:"Flamenco del Caribe", alt:"Flamenco americano · American Flamingo", sci:"Phoenicopterus ruber", family:"Phoenicopteridae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.flamenco, date:"", place:CM, ind:"Caminando por la laguna, con el manglar al fondo"},{img:IMG.flamenco2, date:"", place:CM, ind:"Abriendo las alas: se ven las plumas negras del borde"}],
  desc:"Zancuda enorme, rosada a rojo coral, de cuello y patas larguísimos y un pico grueso doblado hacia abajo con la punta negra. Su color sale de los pigmentos de los camaroncitos y las algas que come: un flamenco mal alimentado se pone pálido. En vuelo muestra las plumas negras del borde del ala.",
  diet:"Camaroncitos de salmuera, larvas de insectos, algas y pequeños caracoles, que filtra con el pico boca abajo mientras camina por el agua.",
  habitat:"Lagunas costeras saladas, salinas y estuarios poco profundos; en Colombia vive sobre todo en La Guajira.",
  tip:"El Santuario de Fauna y Flora Los Flamencos protege las lagunas donde se alimenta. Verlo desde lejos y no acercarle las lanchas evita que gaste energía volando.",
  migration:null
},
{
  id:"rynchops-niger", common:"Rayador", alt:"Pico de tijera · Black Skimmer", sci:"Rynchops niger", family:"Laridae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.rynchops, date:"", place:CM, ind:"Bandada en vuelo: pico rojo y negro, con la mitad de abajo más larga"}],
  desc:"Negro por encima y blanco por debajo, de alas largas y con un pico rojo y negro único: la mitad de abajo es más larga que la de arriba. Vuela a ras del agua con la parte inferior del pico cortando la superficie y lo cierra de golpe cuando toca un pez.",
  diet:"Peces pequeños y camarones que atrapa en vuelo rasante, sobre todo al amanecer, al atardecer y de noche.",
  habitat:"Playas, bancos de arena, lagunas costeras y grandes ríos.",
  migration:null
},
{
  id:"egretta-rufescens", common:"Garza rojiza", alt:"Reddish Egret", sci:"Egretta rufescens", family:"Ardeidae", iucn:"NT", conf:"media",
  confNote:"La foto está borrosa: el cuello rojizo apunta a esta garza, pero no se ven el pico bicolor ni las plumas desgreñadas.",
  photos:[{img:IMG.rufescens, date:"", place:CM, ind:"En el agua baja de la laguna: cuerpo gris azulado y cuello rojizo. La foto está borrosa: no se ven el pico bicolor ni las plumas desgreñadas"}],
  desc:"Garza mediana de cuerpo gris azulado, con la cabeza y el cuello color canela y las plumas desgreñadas. Los adultos tienen el pico rosado con la punta negra. Es la más inquieta de las garzas: caza corriendo en zigzag, dando giros y abriendo las alas para hacer sombra sobre el agua.",
  diet:"Peces pequeños que persigue en aguas someras y saladas.",
  habitat:"Lagunas costeras saladas, salinas y playas poco profundas; es una garza estrictamente costera.",
  tip:"Está casi amenazada: en el siglo XX la cacería por sus plumas casi la acaba, y hoy depende de que las lagunas costeras se conserven tranquilas.",
  migration:null
},
{
  id:"thalasseus-maximus", common:"Gaviotín real", alt:"Charrán real · Royal Tern", sci:"Thalasseus maximus", family:"Laridae", iucn:"LC", conf:"media",
  confNote:"Casi todos tienen el pico anaranjado de los gaviotines reales; a esta distancia no se puede descartar que en el grupo haya algún gaviotín patinegro.",
  photos:[{img:IMG.thalasseus, date:"", place:CM, ind:"Grupo descansando en un playón de la laguna"}],
  desc:"Ave marina blanca y gris perla, con una cresta negra despeinada en la nuca y pico grueso anaranjado. Muchos de los que se ven en el Caribe colombiano llegan desde las costas de Norteamérica fuera de su época de cría.",
  diet:"Peces pequeños que atrapa lanzándose en picada al agua.",
  habitat:"Costas, playas, bahías y desembocaduras; descansa en grupos sobre troncos, bancos de arena y muelles.",
  migration:null
},
{
  id:"pelecanus-occidentalis", common:"Pelícano pardo", alt:"Alcatraz · Brown Pelican", sci:"Pelecanus occidentalis", family:"Pelecanidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.pelecanus, date:"", place:CM, ind:"Joven nadando de frente, con el pico apoyado en el pecho"},{img:IMG.pelecanusPL, date:"", place:PL, ind:"Planeando de frente sobre la playa. Es una silueta a contraluz; en la costa no hay otro pelícano oscuro"},{img:IMG.pelecanus2, date:"", place:CM, ind:"Grupo en un playón: varios se acicalan"}],
  desc:"Ave marina enorme, gris y parda, con la cabeza blanca amarillenta y una bolsa bajo el pico que se estira para atrapar peces. Es el único pelícano que pesca lanzándose en picada desde el aire.",
  diet:"Peces, sobre todo sardinas y lisas, que atrapa con la bolsa del pico después de zambullirse.",
  habitat:"Costas, bahías, manglares y bocas de ríos y canales.",
  migration:null
},
{
  id:"nannopterum-brasilianum", common:"Pato cuervo", alt:"Cormorán neotropical · Neotropic Cormorant", sci:"Nannopterum brasilianum", family:"Phalacrocoracidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.nannopterum, date:"", place:CM, ind:"Silueta en la orilla de la laguna: la cola larga es de pato cuervo, pero no se ve el plumaje"},{img:IMG.nannopterum2, date:"", place:CM, ind:"Grupo descansando en un playón; al fondo, una garza blanca"}],
  desc:"Negro, de cuello largo, cola larga y pico ganchudo con piel amarilla en la base. Sus plumas no son del todo impermeables: eso le ayuda a hundirse al bucear, pero después tiene que posarse con las alas abiertas para secarlas al sol.",
  diet:"Peces que persigue buceando, impulsándose con las patas palmeadas.",
  habitat:"Ciénagas, ríos, lagunas, manglares y costas.",
  migration:null
},
{
  id:"caracara-cheriway", common:"Caracara copetón", alt:"Carancho · Crested Caracara", sci:"Caracara cheriway", family:"Falconidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.caracara, date:"", place:CM, ind:"Despegando de la copa de un árbol espinoso"}],
  desc:"Halcón grande y de patas largas, con capucha negra, cara roja desnuda, cuello blanco y pecho barrado. A diferencia de casi todas las rapaces, camina mucho por el suelo.",
  diet:"Carroña, peces moribundos, tortugas pequeñas, insectos y lo que encuentre; también roba presas a otras aves.",
  habitat:"Sabanas, potreros y orillas abiertas de ciénagas de tierras bajas.",
  migration:null
},
{
  id:"ardea-alba", common:"Garza real", alt:"Garceta grande · Great Egret", sci:"Ardea alba", family:"Ardeidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.albaPL, date:"", place:PL, ind:"En la orilla de piedras del río, frente a un tronco varado"},{img:IMG.albaPL2, date:"", place:PL, ind:"Volando bajo sobre el río. Por confirmar: el pico se ve oscuro y no se ven las patas, así que la garza patiamarilla (E. thula) no se descarta"},
    {img:IMG.albaLO, date:"dic 2026", place:LO, ind:"Posada en la proa de una canoa, mirando el agua"},
    {img:IMG.albaLO2, date:"dic 2026", place:LO, ind:"Despegando del agua con las alas abiertas"},
    {img:IMG.albaLO3, date:"dic 2026", place:LO, ind:"En vuelo rasante sobre el río, con las patas negras estiradas hacia atrás"}],
  desc:"Garza blanca grande, de pico amarillo y patas negras, mucho más grande que la garza patiamarilla y la garcita del ganado. En época de cría le crecen plumas largas y finas en la espalda; por ellas casi desaparece hacia 1900, cuando se usaban en los sombreros de moda.",
  diet:"Peces, ranas, cangrejos e insectos grandes; caza caminando despacio o esperando inmóvil.",
  habitat:"Ciénagas, ríos, manglares, arrozales y potreros inundados.",
  migration:null
},
{
  id:"egretta-thula", common:"Garza patiamarilla", alt:"Garceta nívea · Snowy Egret", sci:"Egretta thula", family:"Ardeidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.thulaPL, date:"", place:PL, ind:"Pescando en la orilla, entre hojas de palma secas"},{img:IMG.thulaPL3, date:"", place:PL, ind:"En vuelo sobre el río: patas negras y dedos amarillos"},{img:IMG.thulaPL2, date:"", place:PL, ind:"Garza blanca abriendo las alas entre la vegetación. No se ven el pico ni las patas: podría ser otra garza blanca"}],
  desc:"Garza blanca mediana con pico negro, piel amarilla entre el pico y el ojo y patas negras con «zapatos» amarillos. Hacia 1900 casi se extingue: sus plumas de cría se usaban en sombreros de moda. La indignación por esa cacería dio origen a las primeras leyes de protección de aves.",
  diet:"Peces pequeños, camarones e insectos. Agita el agua con las patas amarillas para espantar a sus presas.",
  habitat:"Ciénagas, lagunas, manglares y orillas de caños.",
  migration:null
},
{
  id:"crotophaga-sulcirostris", common:"Garrapatero de pico estriado", alt:"Garrapatero · Groove-billed Ani", sci:"Crotophaga sulcirostris", family:"Cuculidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.sulcirostrisSJ, date:"dic 2026", place:SJ, ind:"Posado en un tronco cortado: se ven los surcos del pico y la cola larga"}],
  desc:"Negro, de cola larga y aspecto desaliñado, con un pico alto y arqueado que tiene surcos a lo largo. Se distingue del garrapatero piquiliso por esos surcos y porque el pico no forma una joroba por encima de la frente. Vive en grupos que comparten un solo nido, donde varias hembras ponen y todos ayudan a criar.",
  diet:"Saltamontes, chinches y otros insectos, a menudo los que espanta el ganado; también lagartijas pequeñas y algunos frutos.",
  habitat:"Potreros, matorrales y bordes de caminos de tierras bajas cálidas, sobre todo las más secas.",
  migration:null
},
{
  id:"phimosus-infuscatus", common:"Ibis de cara roja", alt:"Coquito · Bare-faced Ibis",
  sci:"Phimosus infuscatus", family:"Threskiornithidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.phimosusSJ, date:"dic 2026", place:SJ, ind:"Caminando por la orilla de un arroyo: cara desnuda rosada, ojo rojo y pico largo y curvo"}],
  desc:"Ibis negro con brillo verdoso, cara desnuda rojiza y un pico largo y curvo del mismo color. Anda en parejas o grupos que caminan despacio por el lodo.",
  diet:"Larvas, lombrices, caracoles e insectos que saca hundiendo el pico en el barro o en el pasto húmedo.",
  habitat:"Humedales, potreros encharcados, ríos y orillas de lagunas, tanto en tierras bajas como en la Sabana de Bogotá.",
  migration:null
},
{
  id:"bubulcus-ibis", common:"Garcita del ganado", alt:"Garcilla bueyera · Cattle Egret",
  sci:"Bubulcus ibis", family:"Ardeidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.bubulcusSJ, date:"dic 2026", place:SJ, ind:"En plumaje no reproductivo, caminando por el pasto de un potrero"}],
  desc:"Garza blanca pequeña y rechoncha, con pico corto amarillo anaranjado. Es originaria de África: a finales del siglo XIX cruzó el Atlántico por sus propios medios, llegó a Suramérica y en pocas décadas se extendió por todo el continente siguiendo a la ganadería.",
  diet:"Saltamontes y otros insectos que espanta el ganado al caminar; también ranas y lagartijas.",
  habitat:"Potreros con ganado, campos arados y orillas de humedales.",
  migration:null
},
{
  id:"melanerpes-rubricapillus", common:"Carpintero habado", alt:"Carpintero coronirrojo · Red-crowned Woodpecker",
  sci:"Melanerpes rubricapillus", family:"Picidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.melanerpesSJ, date:"dic 2026", place:SJ, ind:"Hembra: corona gris y solo la nuca roja; el macho tiene roja toda la corona"}],
  desc:"Dorso barrado en blanco y negro, cara y partes inferiores beige, y la corona y la nuca rojas en el macho. Es de los pocos carpinteros que se adapta bien a la ciudad.",
  diet:"Insectos y larvas que saca de la madera, frutos y néctar.",
  habitat:"Parques, jardines, manglares y bordes de bosque seco; usa postes y árboles secos para anidar.",
  migration:null
},
{
  id:"machetornis-rixosa", common:"Sirirí bueyero", alt:"Atrapamoscas ganadero · Cattle Tyrant",
  sci:"Machetornis rixosa", family:"Tyrannidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.machetornisLO, date:"dic 2026", place:LO, ind:"Caminando por el piso de una plaza: vientre amarillo, ojo rojo y patas largas de ave que vive en el suelo"}],
  desc:"Pardo grisáceo por encima y amarillo por debajo, con patas largas. A diferencia de casi todos los atrapamoscas, camina y corre por el suelo. Tiene una pequeña mancha roja escondida en la corona.",
  diet:"Insectos que espanta el ganado al caminar; por eso se monta sobre el lomo de vacas y caballos.",
  habitat:"Potreros, prados, canchas y patios abiertos de tierras bajas y medias.",
  migration:null
},
{
  id:"chauna-chavaria", common:"Chavarría", alt:"Aruco · Northern Screamer", sci:"Chauna chavaria", family:"Anhimidae", iucn:"NT", conf:"alta",
  photos:[{img:IMG.chaunaLO, date:"dic 2026", place:LO, ind:"Pareja sobre el buchón, a la orilla del agua"},
    {img:IMG.chaunaLO2, date:"dic 2026", place:LO, ind:"Mejillas blancas, piel roja alrededor del ojo y cuello negro: así se reconoce la chavarría"}],
  desc:"Ave enorme, del tamaño de un pavo, gris oscuro, con la cara blanca y roja alrededor del ojo, el cuello negro y un copete fino en la nuca. Aunque parece una gallina zancuda, su pariente más cercano son los patos. Tiene dos espolones afilados en cada ala y una capa de aire bajo la piel que cruje al tocarla. Su grito, que se oye a kilómetros, le da el nombre en inglés.",
  diet:"Plantas acuáticas, hojas, tallos tiernos y semillas de las orillas de ciénagas y charcas.",
  habitat:"Ciénagas, charcas y pantanos con mucha vegetación flotante del norte de Colombia y el oeste de Venezuela; vive casi solo en esa región.",
  migration:null
},
{
  id:"ramphastos-sulfuratus", common:"Tucán pico iris", alt:"Tucán pechiamarillo · Keel-billed Toucan", sci:"Ramphastos sulfuratus", family:"Ramphastidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.ramphastos, date:"dic 2026", place:SJ, ind:"Pareja en la copa de un árbol: pico verde con franja naranja y punta roja, pecho amarillo y la mancha roja bajo la cola"},
    {img:IMG.ramphastos2, date:"dic 2026", place:SJ, ind:"Los dos tucanes entre las ramas: uno muestra la quilla del pico, el otro la rabadilla blanca"}],
  desc:"El tucán más fácil de reconocer: un pico enorme verde claro, con una franja naranja, la punta roja y la quilla azulada; cara y pecho amarillo limón y el resto negro, con la rabadilla blanca y una mancha roja bajo la cola. El pico parece pesado, pero es hueco y liviano.",
  diet:"Sobre todo frutas; también insectos, lagartijas y, a veces, huevos y pichones de otras aves.",
  habitat:"Bosques húmedos y secos de tierras bajas y piedemontes del norte de Colombia, hasta unos 1.000 m. En los Montes de María anda en parejas o grupos pequeños por las copas.",
  migration:null
},
{
  id:"campylorhynchus-nuchalis", common:"Cucarachero rayado", alt:"Cucarachero listado · Stripe-backed Wren", sci:"Campylorhynchus nuchalis", family:"Troglodytidae", iucn:"LC", conf:"alta",
  photos:[{img:IMG.nuchalis, date:"dic 2026", place:SJ, ind:"Recorriendo una rama gruesa: dorso a rayas blancas y negras y cola barrada"},
    {img:IMG.nuchalis2, date:"dic 2026", place:SJ, ind:"De perfil: corona rayada, ceja clara y pico largo y algo curvo"}],
  desc:"Cucarachero grande con el dorso a rayas blancas y negras, la cola barrada, la corona rayada y una ceja clara; el pecho es blanco con puntos negros. Vive en grupos familiares que cantan a coro, y los jóvenes de crías anteriores ayudan a criar a los nuevos. Solo vive en el norte de Colombia y Venezuela.",
  diet:"Insectos, arañas y otros invertebrados que busca entre la corteza, los líquenes y las hojas secas.",
  habitat:"Bosques secos, sabanas arboladas y bordes de tierras bajas del norte de Colombia y Venezuela, casi siempre cerca de árboles grandes.",
  migration:null
},
{
  id:"myiarchus-sp", common:"Atrapamoscas copetón", alt:"Myiarchus · Myiarchus flycatcher", sci:"Myiarchus sp.", family:"Tyrannidae", iucn:"LC", conf:"baja",
  confNote:"Varias especies son casi iguales: garganta gris, vientre amarillo y alas con barras claras. El pecho gris y la base clara del pico inferior apuntan al atrapamoscas copetón migratorio (M. crinitus), que pasa el invierno del norte en el Caribe; el copetón tropical (M. tyrannulus) y el de Panamá (M. panamensis) se separan sobre todo por la voz y por el color de la cola por debajo.",
  photos:[{img:IMG.myiarchus, date:"dic 2026", place:SJ, ind:"Posado en un cable: garganta gris, vientre amarillo pálido y base clara del pico inferior"}],
  desc:"Atrapamoscas mediano de cabeza algo despeinada, con la garganta y el pecho grises, el vientre amarillo pálido y las alas pardas con dos barras claras. Caza desde perchas a media altura, saliendo a atrapar insectos al vuelo.",
  diet:"Insectos que caza al vuelo o arranca de las hojas; a veces frutos pequeños.",
  habitat:"Bosques secos, bordes y potreros arbolados de tierras bajas.",
  migration:null
}];

const XTRA={"crotophaga-sulcirostris":{sw:[["#141418", "Plumaje"], ["#3A3248", "Brillo morado"]]}, "phimosus-infuscatus":{sw:[["#1E2622", "Plumaje"], ["#3E5A4B", "Brillo verde"], ["#C7656B", "Cara y pico"]]}, "bubulcus-ibis":{sw:[["#F7F7F5", "Plumaje"], ["#F0A83A", "Pico"], ["#D9B98A", "Plumas de cría"]]}, "melanerpes-rubricapillus":{sw:[["#D9372A", "Corona"], ["#1C1C1C", "Barrado"], ["#D8CFB4", "Vientre"]]}, "machetornis-rixosa":{sw:[["#9C9682", "Dorso"], ["#E8D86A", "Vientre"]]}, "chauna-chavaria":{sw:[["#5A5E66", "Cuerpo"], ["#141414", "Cuello"], ["#F2F0EA", "Cara"], ["#E06A6A", "Patas y ojo"]]}, "ramphastos-sulfuratus":{sw:[["#141414", "Plumaje"], ["#F2DA2E", "Cara y pecho"], ["#7CC47A", "Pico"], ["#E8732A", "Franja del pico"], ["#C8202A", "Bajo la cola"]]}, "campylorhynchus-nuchalis":{sw:[["#2A2018", "Barras oscuras"], ["#F2EEE4", "Barras claras"], ["#C9B48A", "Corona"]]}, "myiarchus-sp":{sw:[["#5A5A50", "Dorso"], ["#C9CCC8", "Garganta y pecho"], ["#EEDC8A", "Vientre"]]}, "phoenicopterus-ruber":{sw:[["#F28A7A","Plumaje"],["#E0503C","Alas"],["#151515","Punta del pico"]]}, "rynchops-niger":{sw:[["#151515","Dorso"],["#F4F4F0","Vientre"],["#E0402E","Pico"]]}, "egretta-rufescens":{sw:[["#5E6E86","Cuerpo"],["#A85A44","Cabeza"],["#E8A0A0","Pico"]]}, "thalasseus-maximus":{sw:[["#F7F7F5","Cuerpo"],["#C8CED4","Alas"],["#F08A3A","Pico"],["#151515","Cresta"]]}, "pelecanus-occidentalis":{sw:[["#8C8A86","Cuerpo"],["#F2EBD2","Cabeza"],["#5A4A3A","Cuello"]]}, "nannopterum-brasilianum":{sw:[["#141416","Plumaje"],["#E8B83A","Base del pico"]]}, "caracara-cheriway":{sw:[["#1E1A16","Capucha"],["#E05A3A","Cara"],["#F2EEE4","Cuello"]]}, "ardea-alba":{sw:[["#F7F7F5","Plumaje"],["#E8C03A","Pico"],["#151515","Patas"]]}, "egretta-thula":{sw:[["#F7F7F5","Plumaje"],["#151515","Pico y patas"],["#E8C83A","Patas y cara"]]}};

const HAB={"crotophaga-sulcirostris":["Anda en grupos que se mueven juntos con vuelos cortos y torpes, y se posa en postes y troncos a vigilar el potrero.", "Postes y troncos de los potreros de San Jacinto."], "phimosus-infuscatus":["Camina despacio por las orillas, metiendo el pico curvo en el barro y entre las piedras.", "Orillas de arroyos y potreros encharcados de San Jacinto."], "bubulcus-ibis":["Camina junto a las vacas y atrapa los insectos que estas espantan. Al atardecer vuela en bandadas a dormir en árboles junto al agua.", "Potreros con ganado de San Jacinto."], "melanerpes-rubricapillus":["Trepa por troncos y ramas golpeando la corteza; también come frutas y visita flores.", "Árboles de los potreros y bordes de San Jacinto."], "machetornis-rixosa":["Corre por el suelo detrás de los insectos, a menudo junto al ganado o sobre su lomo. Es de los pocos atrapamoscas que caza caminando.", "Plazas, patios y prados de Lorica."], "chauna-chavaria":["Camina despacio sobre la vegetación flotante con sus dedos larguísimos. Su grito, muy fuerte, se oye a gran distancia.", "Ciénagas con buchón a orillas del Sinú, en Lorica."], "ramphastos-sulfuratus":["Se mueve en parejas o grupos pequeños por las copas, saltando de rama en rama más que volando. Cuando vuela lo hace poco y en línea ondulada.", "Copas de los árboles frutales de San Jacinto, en los Montes de María."], "campylorhynchus-nuchalis":["Anda en grupos ruidosos que recorren las ramas gruesas revisando la corteza y las grietas. Se oye antes de verse.", "Ramas gruesas con líquenes de los árboles de San Jacinto."], "myiarchus-sp":["Se queda quieto en una percha a media altura, sobre un cable o una rama, y sale de repente a cazar un insecto.", "Cables y bordes de bosque de San Jacinto."], "phoenicopterus-ruber":["Camina despacio por el agua baja con la cabeza sumergida, removiendo el fondo con las patas. Para despegar corre sobre el agua batiendo las alas.","Lagunas del santuario, en Camarones; mejor temprano, desde la canoa de los guías."], "rynchops-niger":["Anda en bandadas apretadas que descansan juntas en los bancos de arena, todas mirando hacia el viento. Vuela bajo y en fila sobre el agua quieta.","Bancos de arena y orillas de las lagunas del santuario."], "egretta-rufescens":["Corre en zigzag por el agua baja, se detiene, abre las alas como un paraguas y lanza el pico. Cuando está quieta se reconoce por el cuello desgreñado.","Orillas someras de las lagunas del santuario."], "thalasseus-maximus":["Descansa en grupos ruidosos, todos mirando contra el viento. Pesca volando sobre el agua con el pico hacia abajo y se lanza en picada.","Playones de arena de las lagunas del santuario."], "pelecanus-occidentalis":["Vuela en fila sobre el agua, rozando las olas. Para pescar sube unos metros y se deja caer en picada; luego flota mientras escurre el agua de la bolsa antes de tragar.","Playones de las lagunas del santuario y la playa de Palomino."], "nannopterum-brasilianum":["Bucea durante muchos segundos y reaparece lejos. Pasa largos ratos posado en ramas secas sobre el agua, a menudo con las alas abiertas para secarlas.","Playones y orillas de las lagunas del santuario."], "caracara-cheriway":["Camina por el suelo como un gallinazo y se posa en lo alto de troncos secos. Echa la cabeza hacia atrás cuando grita.","Árboles espinosos y playones abiertos junto a las lagunas."], "ardea-alba":["Camina despacio con el cuello estirado y se queda quieta acechando. Al atardecer vuela en grupos a dormir en árboles junto al agua.","Orillas de piedra del río Palomino."], "egretta-thula":["Muy activa: corre, gira y agita el agua con las patas para sacar presas. Pesca en grupo con otras garzas.","Orillas y desembocadura del río Palomino."]};

const PLACES={"crotophaga-sulcirostris":["prado", "arboles"], "phimosus-infuscatus":["humedal", "prado"], "bubulcus-ibis":["prado"], "melanerpes-rubricapillus":["arboles"], "machetornis-rixosa":["prado"], "chauna-chavaria":["humedal"], "ramphastos-sulfuratus":["arboles"], "campylorhynchus-nuchalis":["arboles"], "myiarchus-sp":["arboles"], "phoenicopterus-ruber":["humedal"], "rynchops-niger":["humedal","cielo"], "egretta-rufescens":["humedal"], "thalasseus-maximus":["humedal"], "pelecanus-occidentalis":["humedal","cielo"], "nannopterum-brasilianum":["humedal"], "caracara-cheriway":["arboles","prado"], "ardea-alba":["humedal"], "egretta-thula":["humedal"]};
const TREND={};
