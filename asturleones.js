/* Asturleonés: un solo curso con tres variedades (asturiano, leonés y mirandés).
   Cada línea es: castellano ~ asturiano ~ leonés ~ mirandés. Con una sola forma, vale para las tres.
   Las formas alternativas se separan con "/".
   Asturiano: norma de la Academia de la Llingua Asturiana. Leonés: hablas occidentales, según
   el curso de la asociación Faceira. Mirandés: Convenção Ortográfica da Língua Mirandesa. */
const AL_FILAS = [
[[`hola ~ hola ~ hola ~ oulá
buenos días ~ bonos díes ~ buenos días ~ buonos dies
buenas tardes ~ bones tardes ~ buenas tardes ~ buonas tardes
buenas noches ~ bones nueches ~ buenas nueites ~ buonas nuites
sí ~ sí ~ sí ~ si
no ~ non ~ non ~ nó`,
`¡Buenos días, María! ~ ¡Bonos díes, María! ~ ¡Buenos días, María! ~ Buonos dies, Marie!
¡Hola, Juan! ~ ¡Hola, Xuan! ~ ¡Hola, Xuan! ~ Oulá, Juan!
¡Buenas tardes, Ana! ~ ¡Bones tardes, Ana! ~ ¡Buenas tardes, Ana! ~ Buonas tardes, Ana!
No, buenas noches. ~ Non, bones nueches. ~ Non, buenas nueites. ~ Nó, buonas nuites.`],
[`gracias ~ gracies ~ gracias ~ oubrigado/oubrigada
por favor ~ por favor ~ por favor ~ por fabor
perdón ~ perdón ~ perdón ~ perdon
adiós ~ adiós ~ adiós ~ adius
hasta luego ~ ta llueu/hasta llueu ~ hasta lluegu ~ até lougo/anté lougo
de nada ~ de nada`,
`Sí, por favor. ~ Sí, por favor. ~ Sí, por favor. ~ Si, por fabor.
No, gracias. ~ Non, gracies. ~ Non, gracias. ~ Nó, oubrigado./Nó, oubrigada.
¡Gracias, hasta luego! ~ ¡Gracies, ta llueu!/¡Gracies, hasta llueu! ~ ¡Gracias, hasta lluegu! ~ Oubrigado, até lougo!/Oubrigada, até lougo!
Perdón, Juan. ~ Perdón, Xuan. ~ Perdón, Xuan. ~ Perdon, Juan.`],
[`¿cómo estás? ~ ¿cómo tas? ~ ¿cúmo estás?/¿cómo estás? ~ cumo stás?
bien ~ bien
muy bien ~ mui bien
¿y tú? ~ ¿y tu? ~ ¿y tu? ~ i tu?
hoy ~ güei ~ güei ~ hoije
mañana ~ mañana ~ mañana ~ manhana`,
`Hola, ¿cómo estás? ~ Hola, ¿cómo tas? ~ Hola, ¿cúmo estás? ~ Oulá, cumo stás?
Estoy bien, gracias. ~ Toi bien, gracies. ~ Estói bien, gracias. ~ Stou bien, oubrigado./Stou bien, oubrigada.
Muy bien, ¿y tú? ~ Mui bien, ¿y tu? ~ Mui bien, ¿y tu? ~ Mui bien, i tu?
Hoy estoy muy bien./Estoy muy bien hoy. ~ Güei toi mui bien./Toi mui bien güei. ~ Güei estói mui bien./Estói mui bien güei. ~ Hoije stou mui bien./Stou mui bien hoije.`]],
[[`yo ~ yo ~ you ~ you
tú ~ tu
soy ~ soi ~ soi ~ sou
eres ~ yes ~ sos ~ sós
es ~ ye
de dónde ~ d'ónde ~ d'ónde ~ d'adonde`,
`Soy de España. ~ Soi d'España. ~ Soi d'España. ~ Sou de Spanha.
¿De dónde eres? ~ ¿D'ónde yes? ~ ¿D'ónde sos? ~ D'adonde sós?
{¿Eres de Oviedo?|¿Eres de León?|¿Eres de Miranda?} ~ ¿Yes d'Uviéu? ~ ¿Sos de Llión? ~ Sós de Miranda?
{Ella es de Gijón.|Ella es de Astorga.|Ella es de Sendim.} ~ Ella ye de Xixón. ~ Ella ye d'Estorga. ~ Eilha ye de Sendin.
{No soy de Avilés.|No soy de Ponferrada.|No soy de Vimioso.} ~ Nun soi d'Avilés. ~ Nun soi de Ponferrada. ~ Nun sou de Bumioso.`],
[`me llamo ~ llámome ~ chámome/llámome ~ chamo-me
te llamas ~ llámeste ~ chámaste/llámaste ~ chamas-te
el nombre ~ el nome ~ el nome ~ l nome
mi (masculino) ~ el mio ~ el mieu ~ l miu
quién ~ quién ~ quién ~ quien
ella ~ ella ~ ella ~ eilha`,
`Me llamo Pedro. ~ Llámome Pedro. ~ Chámome Pedro. ~ Chamo-me Pedro.
¿Cómo te llamas? ~ ¿Cómo te llames? ~ ¿Cúmo te chamas? ~ Cumo te chamas?
Mi nombre es Ana. ~ El mio nome ye Ana. ~ El mieu nome ye Ana. ~ L miu nome ye Ana.
¿Quién es ella? ~ ¿Quién ye ella? ~ ¿Quién ye ella? ~ Quien ye eilha?
Yo soy Juan. ~ Yo soi Xuan. ~ You soi Xuan. ~ You sou Juan.`],
[`hablo ~ falo
hablas ~ fales ~ falas ~ falas
castellano ~ castellanu ~ castellanu ~ castelhano
un poco ~ un pocu ~ un poucu ~ un pouco
la lengua ~ la llingua ~ la llingua ~ la lhéngua
aprendo ~ deprendo/aprendo ~ deprendo/aprendo ~ daprendo`,
`Hablo castellano. ~ Falo castellanu. ~ Falo castellanu. ~ Falo castelhano.
{¿Hablas asturiano?|¿Hablas leonés?|¿Hablas mirandés?} ~ ¿Fales asturianu? ~ ¿Falas llionés? ~ Falas mirandés?
{Hablo un poco de asturiano.|Hablo un poco de leonés.|Hablo un poco de mirandés.} ~ Falo un pocu d'asturianu. ~ Falo un poucu de llionés. ~ Falo un pouco de mirandés.
No hablo inglés. ~ Nun falo inglés. ~ Nun falo inglés. ~ Nun falo anglés.
{Aprendo asturiano.|Aprendo leonés.|Aprendo mirandés.} ~ Deprendo asturianu. ~ Deprendo llionés. ~ Daprendo mirandés.`]],
[[`el café ~ el café ~ el café ~ l café
el agua ~ l'agua ~ l'augua ~ l'auga
el pan ~ el pan ~ el pan ~ l pan
el vino ~ el vinu ~ el vinu ~ l bino
quiero ~ quiero
la cerveza ~ la cerveza ~ la cerveza ~ la cerbeija`,
`Quiero agua. ~ Quiero agua. ~ Quiero augua. ~ Quiero auga.
Quiero un café, por favor. ~ Quiero un café, por favor. ~ Quiero un café, por favor. ~ Quiero un café, por fabor.
¿Quieres vino? ~ ¿Quies vinu? ~ ¿Quieres vinu? ~ Quieres bino?
No quiero pan. ~ Nun quiero pan.`],
[`el queso ~ el quesu ~ el queisu ~ l queiso
el pescado ~ el pescáu ~ el peixe/el pescáu ~ l peixe
la leche ~ la lleche ~ el lleite ~ l lheite
los huevos ~ los güevos ~ los güevos ~ ls uobos
la fruta ~ la fruta ~ la fruta ~ la fruita
la manzana ~ la mazana ~ la mazana ~ la maçana`,
`Como pescado y fruta./Como fruta y pescado. ~ Como pescáu y fruta./Como fruta y pescáu. ~ Como peixe y fruta./Como fruta y peixe. ~ Como peixe i fruita./Como fruita i peixe.
Bebo leche. ~ Bebo lleche. ~ Bebo lleite. ~ Bebo lheite.
No como huevos. ~ Nun como güevos. ~ Nun como güevos. ~ Nun como uobos.
Quiero queso, por favor. ~ Quiero quesu, por favor. ~ Quiero queisu, por favor. ~ Quiero queiso, por fabor.`],
[`la cuenta ~ la cuenta ~ la cuenta ~ la cuonta
la mesa ~ la mesa
la cena ~ la cena
el plato ~ el platu ~ el pratu ~ l prato
caliente ~ caliente
bueno ~ bonu ~ buenu ~ buono`,
`La cuenta, por favor. ~ La cuenta, por favor. ~ La cuenta, por favor. ~ La cuonta, por fabor.
El queso está muy bueno. ~ El quesu ta mui bonu. ~ El queisu está mui buenu. ~ L queiso stá mui buono.
Queremos una mesa para dos. ~ Queremos una mesa pa dos. ~ Queremos una mesa pa dous. ~ Queremos ua mesa pa dous.
La cena está caliente. ~ La cena ta caliente. ~ La cena está caliente. ~ La cena stá caliente.`]],
[[`la madre ~ la madre/la ma ~ la madre/la mai ~ la mai
el padre ~ el padre/el pá ~ el padre/el pai ~ l pai
el hermano ~ l'hermanu ~ l'hermanu ~ l armano
la hermana ~ la hermana ~ la hermana ~ la armana
tengo ~ tengo
la familia ~ la familia ~ la familia ~ la família`,
`Tengo un hermano. ~ Tengo un hermanu. ~ Tengo un hermanu. ~ Tengo un armano.
¿Tienes hermanos? ~ ¿Tienes hermanos? ~ ¿Tienes hermanos? ~ Tenes armanos?
{Mi madre es de Oviedo.|Mi madre es de León.|Mi madre es de Miranda.} ~ La mio madre ye d'Uviéu. ~ La mia madre ye de Llión. ~ La mie mai ye de Miranda.
Este es mi padre. ~ Esti ye'l mio padre. ~ Esti ye'l mieu padre. ~ Este ye l miu pai.`],
[`el niño ~ el neñu ~ el nenu ~ l nino
el hombre ~ l'home ~ l'home ~ l home
la mujer ~ la muyer ~ la muyer ~ la mulhier
el hijo ~ el fíu ~ el fiyu ~ l filho
la hija ~ la fía ~ la fiya ~ la filha
la gente ~ la xente ~ la xente ~ la giente`,
`Tenemos dos hijos. ~ Tenemos dos fíos. ~ Tenemos dous fiyos. ~ Tenemos dous filhos.
{Mi amigo vive en Gijón.|Mi amigo vive en Astorga.|Mi amigo vive en Sendim.} ~ El mio amigu vive en Xixón. ~ El mieu amigu vive n'Estorga. ~ L miu amigo bibe an Sendin.
Mi hija es pequeña. ~ La mio fía ye pequeña. ~ La mia fiya ye pequeña. ~ La mie filha ye pequeinha.
Esta es mi mujer. ~ Esta ye la mio muyer. ~ Esta ye la mia muyer. ~ Esta ye la mie mulhier.`],
[`el perro ~ el perru ~ el perru ~ l perro
el gato ~ el gatu ~ el gatu ~ l gato
pequeño ~ pequeñu ~ pequeñu ~ pequeinho
grande ~ grande
la puerta ~ la puerta ~ la puerta ~ la puorta
la ventana ~ la ventana ~ la ventana ~ la jinela`,
`Mi casa es pequeña. ~ La mio casa ye pequeña. ~ La mia casa ye pequeña. ~ La mie casa ye pequeinha.
Tengo un perro grande. ~ Tengo un perru grande. ~ Tengo un perru grande. ~ Tengo un perro grande.
El gato es pequeño. ~ El gatu ye pequeñu. ~ El gatu ye pequeñu. ~ L gato ye pequeinho.
La puerta está abierta. ~ La puerta ta abierta. ~ La puerta está abierta. ~ La puorta stá abierta.`]],
[[`uno ~ ún ~ unu ~ un
dos ~ dos ~ dous ~ dous
tres ~ tres ~ tres ~ trés
cuatro ~ cuatro ~ cuatro ~ quatro
cinco ~ cinco
seis ~ seis`,
`Dos cafés, por favor. ~ Dos cafés, por favor. ~ Dous cafés, por favor. ~ Dous cafés, por fabor.
Tengo tres hijos. ~ Tengo tres fíos. ~ Tengo tres fiyos. ~ Tengo trés filhos.
Cinco y uno son seis./Uno y cinco son seis. ~ Cinco y ún son seis./Ún y cinco son seis. ~ Cinco y unu son seis./Unu y cinco son seis. ~ Cinco i un son seis./Un i cinco son seis.
Queremos cuatro cervezas. ~ Queremos cuatro cerveces. ~ Queremos cuatro cervezas. ~ Queremos quatro cerbeijas.`],
[`siete ~ siete
ocho ~ ocho ~ ocho/güeito ~ uito
nueve ~ nueve ~ nueve ~ nuobe
diez ~ diez ~ diez ~ dieç
veinte ~ venti ~ veinti ~ binte
cien ~ cien`,
`Tengo veinte años. ~ Tengo venti años. ~ Tengo veinti años. ~ Tengo binte anhos.
¿Cuántos años tienes? ~ ¿Cuántos años tienes? ~ ¿Cuántos años tienes? ~ Quantos anhos tenes?
Siete y tres son diez./Tres y siete son diez. ~ Siete y tres son diez./Tres y siete son diez. ~ Siete y tres son diez./Tres y siete son diez. ~ Siete i trés son dieç./Trés i siete son dieç.
Cuesta ocho euros. ~ Cuesta ocho euros. ~ Cuesta ocho euros. ~ Custa uito ouros.`],
[`¿cuánto cuesta? ~ ¿cuánto cuesta? ~ ¿cuánto cuesta? ~ quanto custa?
el dinero ~ el dineru ~ el dineiru ~ l denheiro
la feria ~ la feria ~ la feira ~ la feira
el mercado ~ el mercáu ~ el mercáu ~ l mercado
compro ~ merco/compro
barato ~ baratu ~ baratu ~ barato`,
`¿Cuánto cuesta esto? ~ ¿Cuánto cuesta esto? ~ ¿Cuánto cuesta esto? ~ Quanto custa esto?
Es muy caro. ~ Ye mui caro.
No tengo dinero. ~ Nun tengo dineru. ~ Nun tengo dineiru. ~ Nun tengo denheiro.
Compro pan en el mercado. ~ Merco pan nel mercáu./Compro pan nel mercáu. ~ Merco pan nel mercáu./Compro pan nel mercáu. ~ Merco pan ne l mercado.`]],
[[`dónde ~ ónde ~ ónde ~ adonde
aquí ~ equí ~ eiquí ~ eiqui
allí ~ ellí ~ allí ~ alhá
la calle ~ la cai/la calle ~ la calle/la cai ~ la rue
la plaza ~ la plaza ~ la praza ~ la praça
la iglesia ~ la ilesia ~ la igresia ~ la eigreija`,
`¿Dónde está la plaza? ~ ¿Ónde ta la plaza? ~ ¿Ónde está la praza? ~ Adonde stá la praça?
El hotel está aquí. ~ L'hotel ta equí. ~ L'hotel está eiquí. ~ L houtel stá eiqui.
Perdón, ¿dónde está el baño? ~ Perdón, ¿ónde ta'l bañu? ~ Perdón, ¿ónde está'l bañu? ~ Perdon, adonde ye la casa de banho?
La iglesia está allí. ~ La ilesia ta ellí. ~ La igresia está allí. ~ La eigreija stá alhá.`],
[`a la derecha ~ a la derecha ~ a la dreita ~ a la dreita
a la izquierda ~ a la izquierda ~ a la izquierda/a la esquierda ~ a la squierda
el camino ~ el camín ~ el caminu/el camín ~ l camino
cerca ~ cerca ~ cerca ~ acerca
lejos ~ lloñe ~ lluenxe/llonxe ~ loinge
el puente ~ la ponte/el puente ~ la ponte/el puente ~ la puonte`,
`Gira a la derecha. ~ Xira a la derecha. ~ Xira a la dreita. ~ Bira a la dreita.
El río está cerca. ~ El ríu ta cerca. ~ El ríu está cerca. ~ L riu stá acerca.
¿Está lejos? ~ ¿Ta lloñe? ~ ¿Está lluenxe? ~ Stá loinge?
El camino es largo. ~ El camín ye llargu. ~ El caminu ye llargu. ~ L camino ye lhargo.`],
[`abierto ~ abiertu ~ abiertu ~ abierto
cerrado ~ zarráu ~ zarráu ~ cerrado
la escuela ~ la escuela ~ la escuela ~ la scuola
el pueblo ~ el pueblu ~ el puebru ~ l pobo
el monte ~ el monte ~ el monte ~ l monte
la lluvia ~ la lluvia ~ la chuvia ~ la chuba`,
`La escuela está cerrada. ~ La escuela ta zarrada. ~ La escuela está zarrada. ~ La scuola stá cerrada.
El museo está en la plaza. ~ El muséu ta na plaza. ~ El muséu está na praza. ~ L museu stá na praça.
Busco una farmacia. ~ Busco una farmacia. ~ Busco una farmacia. ~ Busco ua farmácia./Percuro ua farmácia.
La iglesia está cerca de la plaza. ~ La ilesia ta cerca de la plaza. ~ La igresia está cerca de la praza. ~ La eigreija stá acerca de la praça.`]],
];
/* Notas de cada unidad: [asturiano, leonés, mirandés]; la primera es común a las tres. */
const AL_NOTAS = [
 ['El asturleonés es una lengua con varias formas: asturiano en Asturias, leonés en León y Zamora, y mirandés en Miranda do Douro (Portugal). Hay quien las considera lenguas distintas, sobre todo el mirandés.',
  ['La x suena como sh: xente, Xixón.', 'Muchos masculinos acaban en -u y muchos plurales femeninos en -es: gatu, les cases.'],
  ['La x suena como sh: xente, peixe.', 'No tiene una norma oficial. Aquí usamos las hablas occidentales, con ei y ou (queisu, poucu), como en el curso de la asociación Faceira.'],
  ['La ortografía se parece a la portuguesa: lh es ll y nh es ñ.', 'No se escribe v: vino es bino y vivir, bibir.']],
 ['Los saludos cambian poco de una variedad a otra. Fíjate en «noche»: nueche, nueite y nuite.',
  ['Se dice non para contestar y nun delante del verbo: Non, nun quiero.', '«Estar» se acorta: toi, tas, ta, tamos.'],
  ['Se dice non para contestar y nun delante del verbo: Non, nun quiero.', '«Estar» va completo: estói, estás, está, estamos.'],
  ['Para dar las gracias, un hombre dice oubrigado y una mujer, oubrigada.', 'No se abren las preguntas ni las exclamaciones: solo llevan el signo del final.']],
 ['«Es» se dice ye en las tres. Es la palabra más fácil de reconocer del asturleonés.',
  ['Ser: soi, yes, ye, somos, sois, son.', 'El pronombre va detrás del verbo: llámome. En las preguntas pasa delante: ¿Cómo te llames?'],
  ['Ser: soi, sos, ye, somos, sodes, son.', 'El pronombre va detrás del verbo: chámome. En las preguntas pasa delante: ¿Cúmo te chamas?'],
  ['Ser: sou, sós, ye, somos, sodes, son.', 'El pronombre va detrás del verbo y con guion: chamo-me. En las preguntas pasa delante.']],
 ['Ojo con los artículos: el, la, los en asturiano y leonés; l, la, ls en mirandés.',
  ['El plural femenino es les: les mazanes, «las manzanas».', 'La leche es femenina: la lleche.'],
  ['El plural femenino es las: las mazanas.', 'La leche es masculina: el lleite.'],
  ['El artículo l se escribe suelto y sin apóstrofo delante de consonante: l pan, l bino.', 'La leche es masculina: l lheite.']],
 ['El posesivo lleva artículo en las tres: «la mi casa».',
  ['El mio y la mio son iguales: el mio perru, la mio casa.', 'Ma y pá son formas familiares de «madre» y «padre».'],
  ['El posesivo cambia con el género: el mieu perru, la mia casa.', 'Mai y pai conviven con madre y padre.'],
  ['El posesivo cambia con el género: l miu perro, la mie casa.', 'Armano es «hermano» y armana, «hermana».']],
 ['Mercar es la palabra tradicional para «comprar» en las tres.',
  ['Dos vale para masculino y femenino en el uso general.', 'También oirás les perres por «el dinero».'],
  ['Dos cambia con el género: dous perros, dúas casas.', 'El ocho también se dice güeito.'],
  ['Dos cambia con el género: dous perros, dues casas.', 'El euro se llama ouro.']],
 ['«En la» se une en una sola palabra: na plaza, na praza, na praça.',
  ['En + el es nel: nel mercáu.', 'Tras vocal, el se queda en ’l: ¿ónde ta’l bañu?'],
  ['En + el es nel o no: nel mercáu.', 'Donde el castellano tiene pl o bl, muchas veces hay pr o br: praza, puebru.'],
  ['En + l es ne l: ne l mercado.', 'Rue es «calle» y eigreija, «iglesia».']],
];
const AL_SON = [
 `x=sh inglesa=xente=gente | ll=ll=llobu=lobo | y=y=muyer=mujer | güe=güe=güeyu=ojo | u=u final=gatu=gato | es=es final=cases=casas | f=f=fueu=fuego | ch=ch=nueche=noche`,
 `x=sh inglesa=xente=gente | ll=ll=llobu=lobo | ei=ei=queisu=queso | ou=ou=poucu=poco | güe=güe=güevu=huevo | u=u final=gatu=gato | br=br=puebru=pueblo | ch=ch=chuvia=lluvia`,
 `lh=ll=lhobo=lobo | nh=ñ=anho=año | x=sh inglesa=peixe=pescado | j=j francesa=hoije=hoy | b=b=bino=vino | ç=s suave=maçana=manzana | uo=uo=puorta=puerta | ie=ie=dies=días`,
];
const AL_FORMAS = [
 `bonos=buenos|díes=días|bones=buenas|tardes=tardes|nueches=noches|llueu=luego|ta=está; hasta|hasta=hasta|cómo=cómo|tas=estás|toi=estoy|mui=muy|y=y|d'españa=de España|d'uviéu=de Oviedo|xixón=Gijón|d'avilés=de Avilés|nun=no|te=te|llames=llamas|mio=mi|un=un|una=una|asturianu=asturiano|d'asturianu=de asturiano|inglés=inglés|quies=quieres|agua=agua|como=como|bebo=bebo|pa=para|queremos=queremos|tienes=tienes|hermanu=hermano|hermanos=hermanos|esti=este|esta=esta|ye'l=es el|tenemos=tenemos|fíos=hijos|amigu=amigo|vive=vive|en=en|pequeña=pequeña|abierta=abierta|casa=casa|cafés=cafés|son=son|cerveces=cervezas|años=años|cuántos=cuántos|cuánto=cuánto|cuesta=cuesta|euros=euros|esto=esto|caro=caro|nel=en el|l'hotel=el hotel|ta'l=está el|bañu=baño|xira=gira|a=a|ríu=río|llargu=largo|zarrada=cerrada|muséu=museo|na=en la|busco=busco|farmacia=farmacia|de=de|por=por|favor=favor|pocu=poco|poucu=poco|derecha=derecha|dreita=derecha|izquierda=izquierda|el=el|la=la|güevos=huevos`,
 `buenos=buenos|días=días|buenas=buenas|tardes=tardes|nueites=noches|lluegu=luego|hasta=hasta|cúmo=cómo|estás=estás|estói=estoy|está=está|mui=muy|y=y|d'españa=de España|llión=León|d'estorga=de Astorga|n'estorga=en Astorga|nun=no|te=te|chamas=llamas|mieu=mi|mia=mi|un=un|una=una|llionés=leonés|inglés=inglés|quieres=quieres|augua=agua|como=como|bebo=bebo|pa=para|queremos=queremos|tienes=tienes|hermanu=hermano|hermanos=hermanos|esti=este|esta=esta|ye'l=es el|tenemos=tenemos|fiyos=hijos|amigu=amigo|vive=vive|pequeña=pequeña|abierta=abierta|casa=casa|cafés=cafés|son=son|cervezas=cervezas|años=años|cuántos=cuántos|cuánto=cuánto|cuesta=cuesta|euros=euros|esto=esto|caro=caro|nel=en el|l'hotel=el hotel|está'l=está el|bañu=baño|xira=gira|a=a|ríu=río|llargu=largo|zarrada=cerrada|muséu=museo|na=en la|busco=busco|farmacia=farmacia|de=de|por=por|favor=favor|pocu=poco|poucu=poco|derecha=derecha|dreita=derecha|izquierda=izquierda|el=el|la=la|güevos=huevos`,
 `buonos=buenos|dies=días|buonas=buenas|tardes=tardes|nuites=noches|até=hasta|lougo=luego|cumo=cómo|stás=estás|stou=estoy|stá=está|mui=muy|i=y|spanha=España|sendin=Sendim|bumioso=Vimioso|nun=no|te=te|chamas=llamas|miu=mi|mie=mi|un=un|ua=una|mirandés=mirandés|anglés=inglés|quieres=quieres|auga=agua|como=como|bebo=bebo|pa=para|queremos=queremos|tenes=tienes|armanos=hermanos|este=este|esta=esta|tenemos=tenemos|filhos=hijos|amigo=amigo|bibe=vive|an=en|pequeinha=pequeña|abierta=abierta|casa=casa|banho=baño|cafés=cafés|son=son|cerbeijas=cervezas|anhos=años|quantos=cuántos|quanto=cuánto|custa=cuesta|ouros=euros|esto=esto|caro=caro|ne=en|houtel=hotel|bira=gira|a=a|riu=río|lhargo=largo|cerrada=cerrada|museu=museo|na=en la|busco=busco|farmácia=farmacia|de=de|por=por|fabor=favor|pouco=poco|dreita=derecha|squierda=izquierda|l=el|la=la|uobos=huevos`,
];
{
  const uno = v => build(AL_NOTAS.map(([c, ...t]) => [c, ...t[v]]), [['Letras y parejas', AL_SON[v]]],
    AL_FILAS.map(u => u.map(l => l.map(b => b.split('\n').map(f => {
      const c = f.split(' ~ ').map(x => x.trim()), es = c[0][0] === '{' ? c[0].slice(1, -1).split('|')[v] : c[0];
      return (c[v + 1] || c[1]) + '=' + es;
    }).join(' | ')))));
  const mk = (v, n, en, voz, teclas) => ({ n, en, full: 'Asturleonés', voz, units: uno(v), teclas, forms: AL_FORMAS[v] });
  LANGS.al = { n: 'Asturleonés', full: 'Asturleonés', hola: 'Hola', vars: {
    ast: mk(0, 'Asturiano', 'Asturias', ['ast'], 'á é í ó ú ü ñ'),
    leo: mk(1, 'Leonés', 'León y Zamora', [], 'á é í ó ú ü ñ'),
    mir: mk(2, 'Mirandés', 'Portugal', ['mwl'], 'á é ê í ó ú ç ã'),
  } };
}
