/* Contenido del curso.
   Letras:  "Β β=v=βιβλίο=libro"        (letra = sonido = ejemplo = traducción)
   Palabras: "ο καφές=el café"
   Frases:   "griego/otra opción=español/otra opción"  (la primera es la que se muestra) */
const COURSE = [
{ t:'Las letras', goal:'Lee tus primeras palabras en griego', art:'fish',
  tip:[
    'El griego se lee casi siempre como se escribe. La tilde marca la sílaba fuerte, igual que en español.',
    'Cinco vocales, como en español: a, e, i, o, u. Pero la «i» se puede escribir de varias formas: ι, η, υ, ει, οι.',
    'Ojo con los falsos amigos: Ρ es una r, Η es una i, Ν es una n y Β es una v.',
    'La s tiene dos minúsculas: σ dentro de la palabra y ς solo al final, como en καφές.'],
  l:[
  { t:'Letras conocidas', letters:`Α α=a=αέρας=aire
Ε ε=e=ένα=uno
Ι ι=i=ιδέα=idea
Ο ο=o=όχι=no
Κ κ=k=καφές=café
Τ τ=t=ταξί=taxi
Μ μ=m=μέλι=miel`, r:`τομάτα=tomate
κακάο=cacao
μάτι=ojo
κιμά=carne picada` },
  { t:'Falsos amigos', letters:`Β β=v=βιβλίο=libro
Η η=i=ημέρα=día
Ν ν=n=νερό=agua
Ρ ρ=r=ρύζι=arroz
Υ υ=i=ύπνος=sueño
Χ χ=j=χέρι=mano
Ω ω=o=ώρα=hora`, r:`νερό=agua
χέρι=mano
βουνό=montaña
κρύο=frío` },
  { t:'Letras nuevas', letters:`Γ γ=g suave=γάλα=leche
Δ δ=d suave=δέκα=diez
Θ θ=z de España=θέλω=quiero
Λ λ=l=λεμόνι=limón
Ξ ξ=ks=ξένος=extranjero
Π π=p=παιδί=niño
Σ σ ς=s=σαλάτα=ensalada
Φ φ=f=φίλος=amigo
Ψ ψ=ps=ψωμί=pan
Ζ ζ=s con zumbido=ζάχαρη=azúcar`, r:`φίλος=amigo
ψωμί=pan
θάλασσα=mar
ταξί=taxi` },
  { t:'Parejas de letras', letters:`ου=u=μουσική=música
αι=e=και=y
ει=i=είμαι=soy
μπ=b=μπίρα=cerveza
ντ=d fuerte=ντομάτα=tomate
γκ=g fuerte=γκολ=gol
αυ=av / af=αυτό=esto
ευ=ev / ef=ευχαριστώ=gracias
τσ=ts=τσάι=té`, r:`μπίρα=cerveza
ούζο=ouzo
ντομάτα=tomate
αυτό=esto` }]},

{ t:'Saludos', goal:'Saluda, despídete y da las gracias', art:'star',
  tip:[
    'Γεια σου es para una persona de confianza. Γεια σας es formal, o para varias personas.',
    'Παρακαλώ sirve para «por favor» y también para «de nada».',
    'En griego, el signo de pregunta es un punto y coma: Τι κάνεις;',
    'Cuando llamas a alguien, los nombres masculinos pierden la s: Νίκος se convierte en «Γεια σου, Νίκο».',
    'Ναι significa «sí», aunque suene a «no». ¡Es la trampa clásica!'],
  l:[
  { t:'Hola y adiós', w:`γεια σου=hola (a un amigo)
καλημέρα=buenos días
καλησπέρα=buenas tardes
καληνύχτα=buenas noches (al irse)
ναι=sí
όχι=no`, s:`Καλημέρα, Μαρία!=¡Buenos días, María!
Γεια σου, Νίκο!=¡Hola, Nikos!
Καλησπέρα, Ελένη!=¡Buenas tardes, Elena!
Γεια σου και καληνύχτα!=¡Adiós y buenas noches!/¡Hola y buenas noches!` },
  { t:'Por favor y gracias', w:`ευχαριστώ=gracias
παρακαλώ=por favor
συγγνώμη=perdón
εντάξει=vale
γεια σας=hola (formal)
αντίο=adiós`, s:`Ναι, παρακαλώ.=Sí, por favor.
Όχι, ευχαριστώ.=No, gracias.
Συγγνώμη, κυρία.=Perdón, señora.
Εντάξει, ευχαριστώ πολύ!=¡Vale, muchas gracias!` },
  { t:'¿Cómo estás?', w:`τι κάνεις;=¿cómo estás?
καλά=bien
πολύ καλά=muy bien
εσύ=tú
έτσι κι έτσι=regular
και=y`, s:`Γεια σου, τι κάνεις;=Hola, ¿cómo estás?
Είμαι καλά, ευχαριστώ.=Estoy bien, gracias.
Πολύ καλά, εσύ;=Muy bien, ¿y tú?
Τι κάνεις, Μαρία;=¿Cómo estás, María?` }]},

{ t:'Preséntate', goal:'Di quién eres, de dónde vienes y qué hablas', art:'amphora',
  tip:[
    'Είμαι vale para «ser» y «estar»: είμαι, είσαι, είναι, είμαστε, είστε, είναι.',
    'El verbo ya indica la persona, así que εγώ (yo) y εσύ (tú) casi siempre se omiten, como en español.',
    'Para negar, pon δεν delante del verbo: Δεν είμαι από την Ελλάδα.',
    'Los países y ciudades llevan artículo: η Ισπανία. Después de από cambia: από την Ισπανία.',
    'Los nombres de persona también llevan artículo: ο Νίκος, η Μαρία.'],
  l:[
  { t:'¿De dónde eres?', w:`είμαι=soy
είσαι=eres
είναι=es
από=de (origen)
η Ισπανία=España
η Ελλάδα=Grecia`, s:`Είμαι από την Ισπανία.=Soy de España.
Είσαι από την Ελλάδα;=¿Eres de Grecia?
Είναι από την Αθήνα.=Es de Atenas./Son de Atenas.
Δεν είμαι από την Ελλάδα.=No soy de Grecia.
Από πού είσαι;=¿De dónde eres?` },
  { t:'Me llamo…', w:`με λένε=me llamo
σε λένε=te llamas
πώς=cómo
το όνομα=el nombre
χαίρω πολύ=mucho gusto
εγώ=yo`, s:`Με λένε Πέδρο.=Me llamo Pedro.
Πώς σε λένε;=¿Cómo te llamas?
Το όνομά μου είναι Άννα.=Mi nombre es Ana.
Χαίρω πολύ, Άννα.=Mucho gusto, Ana.
Εγώ είμαι ο Νίκος.=Yo soy Nikos.` },
  { t:'Idiomas', w:`μιλάω=hablo
μιλάς=hablas
ελληνικά=griego (idioma)
ισπανικά=español (idioma)
λίγο=un poco
ο φοιτητής=el estudiante`, s:`Μιλάω ισπανικά.=Hablo español.
Μιλάς ελληνικά;=¿Hablas griego?
Μιλάω λίγο ελληνικά./Μιλάω ελληνικά λίγο.=Hablo un poco de griego./Hablo un poco griego./Hablo griego un poco.
Δεν μιλάω αγγλικά.=No hablo inglés.
Είμαι φοιτητής.=Soy estudiante.` }]},

{ t:'En la taberna', goal:'Pide comida, bebida y la cuenta', art:'jelly',
  tip:[
    'Hay tres géneros: ο (masculino), η (femenino) y το (neutro). Aprende cada nombre con su artículo.',
    'Lo que pides va en acusativo. Los masculinos pierden la s: ο καφές, pero «θέλω έναν καφέ».',
    'Un / una: έναν (masculino), μια (femenino), ένα (neutro), cuando es lo que quieres o tienes.',
    'Los verbos en -ω siguen este patrón: θέλω, θέλεις, θέλει, θέλουμε, θέλετε, θέλουν.',
    'Para brindar: Στην υγειά μας! O simplemente, Γεια μας!'],
  l:[
  { t:'Bebidas y pan', w:`ο καφές=el café
το νερό=el agua
το ψωμί=el pan
το κρασί=el vino
θέλω=quiero
το φαγητό=la comida`, s:`Θέλω ένα νερό.=Quiero un agua./Quiero agua.
Θέλω έναν καφέ, παρακαλώ.=Quiero un café, por favor.
Θέλεις κρασί;=¿Quieres vino?
Δεν θέλω ψωμί.=No quiero pan.
Ένα κρασί, παρακαλώ.=Un vino, por favor.` },
  { t:'¿Qué comes?', w:`το τυρί=el queso
η σαλάτα=la ensalada
το ψάρι=el pescado
το κρέας=la carne
τρώω=como
πίνω=bebo`, s:`Τρώω ψάρι και σαλάτα./Τρώω σαλάτα και ψάρι.=Como pescado y ensalada./Como ensalada y pescado.
Πίνω νερό.=Bebo agua.
Δεν τρώω κρέας.=No como carne.
Θέλω μια σαλάτα με τυρί.=Quiero una ensalada con queso.
Τι πίνεις;=¿Qué bebes?` },
  { t:'La cuenta', w:`ο λογαριασμός=la cuenta
το τραπέζι=la mesa
ο κατάλογος=la carta
νόστιμο=rico (sabroso)
η ταβέρνα=la taberna
στην υγειά μας=salud (al brindar)`, s:`Τον λογαριασμό, παρακαλώ.=La cuenta, por favor.
Το φαγητό είναι πολύ νόστιμο.=La comida está muy rica.
Θέλουμε ένα τραπέζι για δύο.=Queremos una mesa para dos.
Τον κατάλογο, παρακαλώ.=La carta, por favor.
Το ψάρι είναι νόστιμο.=El pescado está rico.` }]},

{ t:'Familia y casa', goal:'Habla de tu gente y de tu hogar', art:'fish',
  tip:[
    'El posesivo va detrás y el artículo se queda: η μητέρα μου, literalmente «la madre mía».',
    'μου (mi), σου (tu), του (su, de él), της (su, de ella), μας (nuestro), σας (vuestro), τους (su, de ellos).',
    'Los adjetivos concuerdan: μικρός (masculino), μικρή (femenino), μικρό (neutro).',
    'Tener: έχω, έχεις, έχει, έχουμε, έχετε, έχουν.',
    'Γυναίκα es «mujer» y «esposa», y άντρας es «hombre» y «marido», como en español coloquial.'],
  l:[
  { t:'Padres y hermanos', w:`η μητέρα=la madre
ο πατέρας=el padre
ο αδερφός=el hermano
η αδερφή=la hermana
έχω=tengo
μου=mi`, s:`Έχω έναν αδερφό.=Tengo un hermano.
Έχεις αδέρφια;=¿Tienes hermanos?
Η μητέρα μου είναι από την Κρήτη.=Mi madre es de Creta.
Αυτός είναι ο πατέρας μου.=Este es mi padre./Él es mi padre.
Η αδερφή σου μιλάει ελληνικά.=Tu hermana habla griego.` },
  { t:'Amigos e hijos', w:`το παιδί=el niño
ο άντρας=el hombre
η γυναίκα=la mujer
ο φίλος=el amigo
η φίλη=la amiga
ο γιος=el hijo`, s:`Έχουμε δύο παιδιά.=Tenemos dos hijos./Tenemos dos niños.
Η γυναίκα μου είναι Ελληνίδα.=Mi mujer es griega.
Ο φίλος μου μένει στην Αθήνα.=Mi amigo vive en Atenas.
Ο γιος μου είναι φοιτητής.=Mi hijo es estudiante.
Αυτή είναι η φίλη μου.=Esta es mi amiga./Ella es mi amiga.` },
  { t:'Mi casa', w:`το σπίτι=la casa
ο σκύλος=el perro
η γάτα=la gata
μεγάλος=grande
μικρός=pequeño
όμορφος=bonito`, s:`Το σπίτι μου είναι μικρό.=Mi casa es pequeña.
Έχω έναν μεγάλο σκύλο.=Tengo un perro grande.
Η γάτα είναι όμορφη.=La gata es bonita.
Ο σκύλος μου είναι μικρός.=Mi perro es pequeño.
Έχουν μια γάτα.=Tienen una gata.` }]},

{ t:'Números y compras', goal:'Cuenta, pregunta precios y compra', art:'amphora',
  tip:[
    'El 1, el 3 y el 4 cambian con el género: τρία παιδιά (neutro), pero τρεις καφέδες (masculino).',
    'Para el precio: Πόσο κάνει; Se responde con «Κάνει δέκα ευρώ».',
    'La edad se dice con «ser»: Είμαι είκοσι χρονών, literalmente «soy de veinte años».',
    'También oirás εφτά, οχτώ y εννιά: son variantes cotidianas de 7, 8 y 9.',
    'Del 11 al 13: έντεκα, δώδεκα, δεκατρία. Decenas: τριάντα (30), σαράντα (40), πενήντα (50).'],
  l:[
  { t:'Del uno al seis', w:`ένα=uno
δύο=dos
τρία=tres
τέσσερα=cuatro
πέντε=cinco
έξι=seis`, s:`Δύο καφέδες, παρακαλώ.=Dos cafés, por favor.
Έχω τρία παιδιά.=Tengo tres hijos./Tengo tres niños.
Πέντε και ένα κάνουν έξι./Ένα και πέντε κάνουν έξι.=Cinco y uno son seis./Uno y cinco son seis.
Θέλουμε τρεις καφέδες.=Queremos tres cafés.` },
  { t:'Del siete al cien', w:`επτά=siete
οκτώ=ocho
εννέα=nueve
δέκα=diez
είκοσι=veinte
εκατό=cien`, s:`Είμαι είκοσι χρονών.=Tengo veinte años.
Επτά και τρία κάνουν δέκα./Τρία και επτά κάνουν δέκα.=Siete y tres son diez./Tres y siete son diez.
Κάνει οκτώ ευρώ.=Cuesta ocho euros.
Πόσων χρονών είσαι;=¿Cuántos años tienes?` },
  { t:'De compras', w:`πόσο κάνει;=¿cuánto cuesta?
ακριβό=caro
φτηνό=barato
η αγορά=el mercado
αγοράζω=compro
τα λεφτά=el dinero`, s:`Πόσο κάνει αυτό;=¿Cuánto cuesta esto?/¿Cuánto cuesta eso?
Κάνει δέκα ευρώ.=Cuesta diez euros.
Είναι πολύ ακριβό.=Es muy caro.
Δεν έχω λεφτά.=No tengo dinero.
Αγοράζω ψωμί στην αγορά.=Compro pan en el mercado.` }]},

{ t:'Por la ciudad', goal:'Pregunta por un lugar y entiende la respuesta', art:'columns',
  tip:[
    'Σε (en, a) se une al artículo: στον (masculino), στη(ν) (femenino), στο (neutro).',
    'La misma palabra sirve para «en» y «a»: στην πλατεία es «en la plaza» y «a la plaza».',
    'Las instrucciones formales acaban en -τε: πηγαίνετε, στρίψτε.',
    'Υπάρχει significa «hay»: Υπάρχει φαρμακείο εδώ;',
    'Πού con tilde pregunta «dónde». Sin tilde, που significa «que».'],
  l:[
  { t:'¿Dónde está?', w:`πού=dónde
εδώ=aquí
εκεί=allí
ο σταθμός=la estación
το ξενοδοχείο=el hotel
η τουαλέτα=el baño`, s:`Πού είναι ο σταθμός;=¿Dónde está la estación?
Το ξενοδοχείο είναι εδώ.=El hotel está aquí.
Συγγνώμη, πού είναι η τουαλέτα;=Perdón, ¿dónde está el baño?
Η ταβέρνα είναι εκεί.=La taberna está allí.` },
  { t:'Direcciones', w:`δεξιά=a la derecha
αριστερά=a la izquierda
ευθεία=todo recto
κοντά=cerca
μακριά=lejos
ο δρόμος=la calle`, s:`Πηγαίνετε ευθεία.=Vaya todo recto./Vayan todo recto.
Στρίψτε δεξιά.=Gire a la derecha./Giren a la derecha.
Η θάλασσα είναι κοντά.=El mar está cerca.
Ο σταθμός είναι αριστερά.=La estación está a la izquierda.
Είναι μακριά;=¿Está lejos?` },
  { t:'Lugares', w:`το φαρμακείο=la farmacia
το νοσοκομείο=el hospital
το μουσείο=el museo
η πλατεία=la plaza
η εκκλησία=la iglesia
ανοιχτό=abierto`, s:`Το μουσείο είναι κοντά στην πλατεία.=El museo está cerca de la plaza.
Το φαρμακείο είναι ανοιχτό.=La farmacia está abierta.
Ψάχνω ένα φαρμακείο.=Busco una farmacia.
Υπάρχει νοσοκομείο εδώ;=¿Hay un hospital aquí?/¿Hay hospital aquí?
Η εκκλησία είναι στην πλατεία.=La iglesia está en la plaza.` }]},

{ t:'Mi día a día', goal:'Cuenta tu rutina y lo que te gusta', art:'turtle',
  tip:[
    'Hay dos grandes grupos de verbos: δουλεύω, δουλεύεις, δουλεύει… y μιλάω, μιλάς, μιλάει…',
    'Algunos verbos acaban en -μαι: κοιμάμαι (duermo), κοιμάσαι (duermes), κοιμάται (duerme).',
    '«Me gusta» funciona como en español: μου αρέσει (una cosa) y μου αρέσουν (varias).',
    'Ποτέ (nunca) se combina con δεν: Δεν τρώω ποτέ κρέας.',
    'No hay infinitivo: en el diccionario, los verbos aparecen en la forma de «yo».'],
  l:[
  { t:'Verbos de cada día', w:`ξυπνάω=me despierto
δουλεύω=trabajo
διαβάζω=leo
γράφω=escribo
κοιμάμαι=duermo
μένω=vivo (en un lugar)`, s:`Δουλεύω στην Αθήνα.=Trabajo en Atenas.
Διαβάζω ένα βιβλίο.=Leo un libro.
Πού μένεις;=¿Dónde vives?
Κοιμάμαι στο ξενοδοχείο.=Duermo en el hotel.
Γράφεις ένα γράμμα.=Escribes una carta.` },
  { t:'¿Con qué frecuencia?', w:`κάθε μέρα=cada día
πάντα=siempre
ποτέ=nunca
συχνά=a menudo
τώρα=ahora
μετά=después`, s:`Πίνω καφέ κάθε μέρα./Κάθε μέρα πίνω καφέ.=Bebo café cada día./Cada día bebo café.
Δεν τρώω ποτέ κρέας./Ποτέ δεν τρώω κρέας.=Nunca como carne./No como carne nunca./No como nunca carne.
Τώρα διαβάζουμε./Διαβάζουμε τώρα.=Ahora leemos./Leemos ahora.
Πάντα ξυπνάω νωρίς./Ξυπνάω πάντα νωρίς.=Siempre me despierto temprano./Me despierto siempre temprano.` },
  { t:'Me gusta', w:`μου αρέσει=me gusta
σου αρέσει=te gusta
η μουσική=la música
το βιβλίο=el libro
η θάλασσα=el mar
αγαπάω=amo`, s:`Μου αρέσει η θάλασσα.=Me gusta el mar.
Σου αρέσει η μουσική;=¿Te gusta la música?
Δεν μου αρέσει το ψάρι.=No me gusta el pescado.
Μου αρέσουν τα βιβλία.=Me gustan los libros.
Αγαπάω την Ελλάδα.=Amo Grecia.` }]},

{ t:'Tiempo y clima', goal:'Di el día, la hora y si hace calor', art:'jelly',
  tip:[
    'Lunes a jueves son números: Δευτέρα (segunda), Τρίτη (tercera), Τετάρτη (cuarta), Πέμπτη (quinta).',
    '«El viernes» como momento va en acusativo: την Παρασκευή.',
    'La hora es femenina: Είναι τρεις (las tres), Είναι μία (la una). «A las» se dice στις.',
    'Y media: και μισή. Y cuarto: και τέταρτο. Menos cuarto: παρά τέταρτο.',
    'El calor y el frío se «hacen» (κάνει ζέστη), pero el sol se «tiene» (έχει ήλιο).'],
  l:[
  { t:'Días de la semana', w:`η Δευτέρα=el lunes
η Τρίτη=el martes
η Τετάρτη=el miércoles
η Πέμπτη=el jueves
η Παρασκευή=el viernes
το Σάββατο=el sábado
η Κυριακή=el domingo`, s:`Σήμερα είναι Δευτέρα.=Hoy es lunes.
Δουλεύω την Παρασκευή.=Trabajo el viernes.
Δεν δουλεύω την Κυριακή.=No trabajo el domingo.
Αύριο είναι Σάββατο.=Mañana es sábado.` },
  { t:'¿Qué hora es?', w:`τι ώρα είναι;=¿qué hora es?
σήμερα=hoy
αύριο=mañana (el día siguiente)
το πρωί=la mañana
το βράδυ=la noche
και μισή=y media`, s:`Συγγνώμη, τι ώρα είναι;=Perdón, ¿qué hora es?
Είναι τρεις η ώρα.=Son las tres.
Είναι πέντε και μισή.=Son las cinco y media.
Το βράδυ διαβάζω./Διαβάζω το βράδυ.=Por la noche leo./Leo por la noche.` },
  { t:'El clima', w:`ο καιρός=el tiempo (clima)
ο ήλιος=el sol
η βροχή=la lluvia
κάνει ζέστη=hace calor
κάνει κρύο=hace frío
το καλοκαίρι=el verano`, s:`Σήμερα κάνει ζέστη./Κάνει ζέστη σήμερα.=Hoy hace calor./Hace calor hoy.
Έχει ήλιο.=Hace sol.
Βρέχει πολύ.=Llueve mucho.
Το καλοκαίρι πάω στη θάλασσα.=En verano voy al mar.
Το βράδυ κάνει κρύο./Κάνει κρύο το βράδυ.=Por la noche hace frío./Hace frío por la noche.` }]},

{ t:'De viaje', goal:'Compra un billete, llega al hotel y pide ayuda', art:'anchor',
  tip:[
    'Para el medio de transporte se usa με (con): με το πλοίο, με το λεωφορείο.',
    'Tras για (para, hacia) va el acusativo: ένα εισιτήριο για την Πάρο.',
    'La forma de respeto es la segunda persona del plural: Μιλάτε αγγλικά;',
    'Αργά significa «tarde» y también «despacio».',
    'En Grecia, el número europeo de emergencias es el 112.'],
  l:[
  { t:'Barcos y billetes', w:`το πλοίο=el barco
το αεροπλάνο=el avión
το λεωφορείο=el autobús
το εισιτήριο=el billete
το νησί=la isla
το λιμάνι=el puerto`, s:`Το πλοίο φεύγει στις οκτώ.=El barco sale a las ocho.
Ένα εισιτήριο για την Πάρο.=Un billete para Paros.
Πού είναι το λιμάνι;=¿Dónde está el puerto?
Το νησί είναι πολύ όμορφο.=La isla es muy bonita.
Πάω με το λεωφορείο.=Voy en autobús.` },
  { t:'En el hotel', w:`το δωμάτιο=la habitación
το κλειδί=la llave
η βαλίτσα=la maleta
το διαβατήριο=el pasaporte
το κρεβάτι=la cama
η κράτηση=la reserva`, s:`Έχω κράτηση.=Tengo una reserva./Tengo reserva.
Θέλω ένα δωμάτιο για δύο νύχτες.=Quiero una habitación para dos noches.
Δεν έχω το διαβατήριό μου.=No tengo mi pasaporte.
Το κλειδί, παρακαλώ.=La llave, por favor.
Η βαλίτσα μου είναι μεγάλη.=Mi maleta es grande.` },
  { t:'Pedir ayuda', w:`βοήθεια=ayuda
ο γιατρός=el médico
πονάει=duele
δεν καταλαβαίνω=no entiendo
πιο αργά=más despacio
η αστυνομία=la policía`, s:`Χρειάζομαι έναν γιατρό.=Necesito un médico.
Πονάει το κεφάλι μου./Το κεφάλι μου πονάει.=Me duele la cabeza.
Μιλήστε πιο αργά, παρακαλώ.=Hable más despacio, por favor./Por favor, hable más despacio.
Μιλάτε αγγλικά;=¿Habla inglés?
Συγγνώμη, δεν καταλαβαίνω.=Perdón, no entiendo.` }]},

{ t:'Ayer', goal:'Cuenta lo que hiciste', art:'columns',
  tip:[
    'El pasado simple (aoristo) equivale a nuestro «comí, fui, vi».',
    'Terminaciones: -α, -ες, -ε, -αμε, -ατε, -αν. Αγόρασα, αγόρασες, αγόρασε…',
    'El acento retrocede hasta la antepenúltima sílaba. Si el verbo es corto, se añade una έ-: γράφω, έγραψα.',
    'Los más usados son irregulares: τρώω, έφαγα; πίνω, ήπια; βλέπω, είδα; πάω, πήγα.',
    'Para «hace dos días» se dice πριν από δύο μέρες, literalmente «antes de dos días».'],
  l:[
  { t:'Fui y vi', w:`ήμουν=yo era
ήταν=él era
χθες=ayer
είχα=yo tenía
πήγα=fui
είδα=vi`, s:`Χθες ήμουν στην Αθήνα./Ήμουν στην Αθήνα χθες.=Ayer estaba en Atenas./Estaba en Atenas ayer.
Πήγα στο μουσείο.=Fui al museo.
Είδα τη θάλασσα.=Vi el mar.
Το ξενοδοχείο ήταν ακριβό.=El hotel era caro.
Είχα έναν σκύλο.=Tenía un perro.` },
  { t:'Lo que hice', w:`έφαγα=comí
ήπια=bebí
αγόρασα=compré
διάβασα=leí
έγραψα=escribí
μίλησα=hablé`, s:`Έφαγα ψάρι στην ταβέρνα.=Comí pescado en la taberna.
Ήπιαμε κρασί.=Bebimos vino.
Αγόρασες ψωμί;=¿Compraste pan?
Διάβασα το βιβλίο.=Leí el libro.
Μίλησα με τη μητέρα μου.=Hablé con mi madre.` },
  { t:'Hace tiempo', w:`ήρθα=vine
έφυγα=me fui
κοιμήθηκα=dormí
πέρυσι=el año pasado
πριν=antes
η εβδομάδα=la semana`, s:`Πέρυσι πήγαμε στην Κρήτη./Πήγαμε στην Κρήτη πέρυσι.=El año pasado fuimos a Creta./Fuimos a Creta el año pasado.
Ήρθα πριν από δύο μέρες.=Vine hace dos días.
Κοιμήθηκα πολύ καλά.=Dormí muy bien.
Πού πήγες χθες;/Χθες πού πήγες;=¿Dónde fuiste ayer?` }]},

{ t:'Planes y deseos', goal:'Habla del futuro y conecta ideas', art:'turtle',
  tip:[
    'El futuro es fácil: θα y el verbo. Θα έχω (tendré), θα είμαι (estaré).',
    'Para una acción puntual, el verbo cambia de raíz: πηγαίνω, θα πάω; τρώω, θα φάω; βλέπω, θα δω.',
    'Donde el español usa infinitivo, el griego usa να y el verbo conjugado: Θέλω να πάω, «quiero ir».',
    'Πρέπει να es «tener que», y no cambia con la persona: Πρέπει να φύγω, πρέπει να φύγεις.',
    'Γιατί pregunta «por qué» y también puede responder «porque», igual que επειδή.'],
  l:[
  { t:'Mañana iré', w:`θα πάω=iré
θα φάω=comeré
θα δω=veré
θα έρθω=vendré
θα είμαι=estaré
θα έχω=tendré`, s:`Αύριο θα πάω στο νησί./Θα πάω στο νησί αύριο.=Mañana iré a la isla./Iré a la isla mañana.
Θα έρθεις μαζί μου;=¿Vendrás conmigo?
Θα φάμε στις εννέα.=Comeremos a las nueve.
Δεν θα είμαι εδώ.=No estaré aquí.
Θα δω τον φίλο μου.=Veré a mi amigo.` },
  { t:'Quiero y puedo', w:`μπορώ=puedo
πρέπει=hay que
ελπίζω=espero (tener esperanza)
μαζί=juntos
μαθαίνω=aprendo
ξέρω=sé`, s:`Θέλω να πάω στην Ελλάδα.=Quiero ir a Grecia.
Μπορώ να πληρώσω με κάρτα;=¿Puedo pagar con tarjeta?
Πρέπει να φύγω.=Tengo que irme./Me tengo que ir.
Μαθαίνω ελληνικά.=Aprendo griego.
Θέλω να μιλάω ελληνικά.=Quiero hablar griego.` },
  { t:'Conecta ideas', w:`νομίζω=creo
γιατί=por qué
επειδή=porque
αλλά=pero
αν=si (condición)
ίσως=quizás`, s:`Γιατί μαθαίνεις ελληνικά;=¿Por qué aprendes griego?
Μαθαίνω ελληνικά επειδή μου αρέσουν.=Aprendo griego porque me gusta.
Νομίζω ότι έχεις δίκιο.=Creo que tienes razón.
Είναι δύσκολο αλλά μου αρέσει.=Es difícil pero me gusta.
Αν βρέξει, θα μείνω στο σπίτι.=Si llueve, me quedaré en casa.` }]}
];

/* Pistas al tocar una palabra dentro de una frase */
const FORMS = `γεια=hola|σου=tu; te|σας=vuestro; usted|νικο=Nikos|μαρια=María|ελενη=Elena|αννα=Ana|πεδρο=Pedro|νικοσ=Nikos|κυρια=señora|πολυ=muy; mucho|τι=qué|κανεισ=haces; estás|δεν=no (ante verbo)|την=la|τη=la|τον=el|το=el, la (neutro)|τα=los, las (neutro)|ο=el|η=la|αθηνα=Atenas|κρητη=Creta|παρο=Paros|με=me; con|σε=te|λενε=llaman|ονομα=nombre|χαιρω=me alegro|αγγλικα=inglés|ενα=un, uno|εναν=un|μια=una|καφε=café|καφεδεσ=cafés|θελεισ=quieres|θελουμε=queremos|πινεισ=bebes|λογαριασμο=cuenta|καταλογο=carta, menú|για=para|αδερφο=hermano|αδερφια=hermanos|εχεισ=tienes|εχει=tiene; hay|εχουμε=tenemos|εχουν=tienen|αυτοσ=este, él|αυτη=esta, ella|αυτο=esto|μιλαει=habla|μιλατε=habla usted|μιληστε=hable|παιδια=niños, hijos|ελληνιδα=griega|μενει=vive|μενεισ=vives|στην=en la, a la|στη=en la, a la|στο=en el, al|στισ=a las|μικρο=pequeño|μεγαλο=grande|μεγαλη=grande|σκυλο=perro|ομορφη=bonita|ομορφο=bonito|κανουν=hacen, son|κανει=hace; cuesta|τρεισ=tres|χρονων=de años|ευρω=euros|ποσων=de cuántos|ποσο=cuánto|πηγαινετε=vaya|στριψτε=gire|ψαχνω=busco|υπαρχει=hay|γραφεισ=escribes|γραμμα=carta|καθε=cada|μερα=día|μερεσ=días|διαβαζουμε=leemos|νωρισ=temprano|αρεσει=gusta|αρεσουν=gustan|βιβλια=libros|ωρα=hora|μιση=media|ζεστη=calor|κρυο=frío|ηλιο=sol|βρεχει=llueve|παω=voy, ir|φευγει=sale, se va|νυχτεσ=noches|χρειαζομαι=necesito|γιατρο=médico|κεφαλι=cabeza|πιο=más|αργα=despacio; tarde|καταλαβαινω=entiendo|ηπιαμε=bebimos|αγορασεσ=compraste|πηγαμε=fuimos|πηγεσ=fuiste|θα=(marca de futuro)|ερθεισ=vengas|φαμε=comamos|δω=vea|φιλο=amigo|να=que (une verbos)|πληρωσω=pagar|καρτα=tarjeta|φυγω=irme|μαθαινεισ=aprendes|οτι=que|δικιο=razón|δυσκολο=difícil|βρεξει=llueve (futuro)|μεινω=quedarme`;
