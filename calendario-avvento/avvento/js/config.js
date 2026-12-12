/* =====================  IMPOSTAZIONI DA MODIFICARE  ===================== */
const CONFIG = {
  anno: 2026,
  immagine: "img/calendario.PNG",              // immagine quadrata del calendario (es. 1600x1600)
  playlistId: "PLXDIWdzwm84I",         // la parte dopo "list=" nel link della playlist YouTube
  link2025: "https://elohiris.github.io/Calendario-dell-avvento/",
  nuovaScheda:true                           // true = la pagina del giorno si apre in una nuova scheda
};

/* Posizione delle 25 caselle nella griglia 5x5 (la 25 è quella centrale) */
const ORDINE = [7,19,3,12,22,  16,1,24,5,14,  10,23,25,18,2,  21,8,15,4,17,  9,20,6,13,11];

/* Contenuto di ogni giorno. Per ciascuno:
   - immagine: foto che si vede sotto la casella appena aperta (cliccandola si va alla pagina)
   - pagina:   facoltativo. Se vuoto si apre giorno.html?g=N; altrimenti l'indirizzo che scrivi (anche esterno)
   - titolo, video (link YouTube o ID), articolo (lista di paragrafi, ammesso HTML), link (pulsante finale)
   I giorni non compilati mostrano comunque una pagina generica. */
const GIORNI = {
  1: {
    titolo: "Si comincia!",
    immagine: "img/giorni/01.jpg",
    video: "https://youtu.be/TDB297xGkV0",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Erano tanti i titoli con cui avrei voluto aprire questo calendario dell’avvento, ma nel momento in cui ho deciso che avrei fatto tutto il calendario di copie fisiche c’era un titolo solo che persisteva nella mia mente: Tarzan per PS1.",

"Ho giocato per la prima volta a questo titolo all’incirca nel 2006 e me ne sono innamorata, non solo perchè potevo davvero vivere l’avventura di uno dei miei cartoni preferiti, ma perchè è stato il primo modo in cui approcciavo ai videogiochi e un platform, continuerò sempre a dirlo, è una scelta perfetta da far giocare a un bambino come primo approccio a questo mondo. Poi da grande l’ho sempre ricordato con tenera nostalgia, seppur non l’ho mai finito per colpa dell’assenza di una memory card. Quando poi ho dovuto stilare la lista dei gamemas di quest’anno, il primo titolo che ho detto è stato propio Tarzan, ed eccoci qui cari amici a iniziare questo nuovo calenario per tutti noi nerd con una chicca vecchia, ma sempre gradita.",

"La storia è semplice: entarndo  nei panni di Tarzan dobbiamo superare ostacoli e sfide prorpio come nel lungometraggio, partendo dalla sua tenera età di ragazzo curioso e super dinamico fino ad arrivare all’età adulta per sconfiggere i principali nemici presenti anche nel film, come il cacciatore Clayton. Ogni capitolo del gioco è intervallato da spezzoni del film, con anche la presenza delle iconiche canzoni disney, che rendono indubbiamente l’atmosfera ancora più magica. Se visto dagli occhi di un bambino può sembrare di vivere davvero quella storia che fino a poco prima era solo narrazione senza interazione, visto da un adulto questo titolo ti riporta indietro nel tempo ai classici giochi platform dove ogni livello cresceva di difficoltà e la sfida non è solo salti perfetti e attacchi impeccabili, ma anche l’esplorazione per completare il gioco.", 

"Un’aspetto del gameplay che mi è piaciuto e inizialmente non mi aspettavo è la varietà di ambienti da espolare non solo in 2D, ma anche con un 2.5D, che devo dire rende la ricerca di oggetti molto dinamica e particolare se pensiamo ai classici platform.",

"Spero che questo viaggio vi piaccia e che possiate trovare il prossimo videogioco da mettere in wish list", 

"Grazie e buoni gamemas!",

"tarzan: 1999 - platform basato sulla storia dell’omonimo film - piattaforme: ps1, nintendo 64, game boy color, microsoft windows - pubblicato da diverse aziende a seconda del paese e piattaforma: konami per il giappone, sony computer entertainment, activision e disney interactive."
      
    ]
  },
  2: {
    titolo: "Secondo giorno, un novo mondo!",
    immagine: "img/giorni/02.jpg",
    video: "https://youtu.be/67m3eVucVGM",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Lo devo confessare, questo gioco non è stato in lista fino a due giorni prima della registrazione. Al suo posto ci sarebbe dovuto essere un altro titolo davvero iconico per quegli anni (non lo spoilero, non si sa mai che l’anno prossimo lo riesca a trovare), quindi quando sono andata a cercare videogiochi ps1 ho trovato Il pianeta del tesoro e l’ho provato subito assieme a voi.",

"Il film visto e rivisto quando ero piccola già mi aveva rapita con “viaggi nello spazio” e “pirati”, ovviamente più di vent’anni dopo dovevo assolutamente provare la versione del videogioco.",

"Come Tarzan, e tutti i giochi di quella generazione basata sui lungometraggi animati, riprende scene e personaggi già visti su schermo, ma dando la possibilità di vivere più attivamente le loro avventure, attraverso esplorazioni ambientali, combattimenti enigmi e la continua scoperta di oggetti che prima o poi saranno utili.",

"Forse un pochino macchinoso, almeno per me che sono più abituata a una reattività più fluida, ma indubbiamente una chicca per chi volesse recuperare un bel titolo tra stelle e pirati, che diciamolo sono tematiche e ambienti che attirano sempre noi giocatori.",

"Ciurma! Il viaggio è appena partito e non vedo l’ora di attraccare in un altro mondo videoludico.",

"Grazie e buoni gamemas!",

"Il pianeta del tesoro: 2002 - azione e avventura basato sulla storia dell’omonimo film - piattaforme: ps1 - prodotto da Disney Interactive e pubblicato da Sony."
    ]
  },
  3: {
    titolo: "Entriamo nel mondo Nintendo con i nostri cuccioli",
    immagine: "img/giorni/03.jpg",
    video: "https://youtu.be/ugE90IcDdTk",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Questo titolo non è solo un pilastro dei giochi per nintendo ds, ma è nei cuori di tutti, o almeo tutti quelli che sognavano un amico a quattro zampe e non gli è mai stato donato. Mi ricordo che giocavo ore con il mio golden retiver Nutella (i miei cuccioli avevano rigorosamente nomi di cibo), i sabati pomeriggio a portarlo a spasso e quando si andava da qualche parte con la mia famiglia, ovviamente il nintendo ds veniva con me e i viaggi in macchina si trasformavano in corse al parco, coccole e bagni super insaponati, mentre mio padre guidava e probabilmente si chiedeva perchè urlassi ogni due minuti “Nutella vieni qui!”.",

"Per mia fortuna non era un gioco con una fine e quindi l’unica cosa che mi faceva accendere il nintendo Ds era per vedere come stavano i cuccioli, negli anni ‘90 c’era il tamagochi, noi avevamo nintendogs, quindi era ovvio che un titolo così importante per me doveva finire nei gamemas.",

"Qui la vita è semplice, bisogna prendersi cura di un cucciolo di cane, preoccuparsi di nutrirlo, portarlo a spasso, tenerlo pulito e farlo giocare. La particolarià di questo gioco è l’interazione che c’è tra te e il gioco, sfruttando ogni tecnologia della console. Infatti il nintendo ti permetteva di avere doppio schermo di cui quello inferiore tattile e il microfono, in questo modo potevi chiamare il tuo cuccilo, coccolarlo e sparargli le bolle di sapone grazie prorpio allo sfruttamento dell’inera console.",

"Spero che questo viaggio vi stia piacendo e che possiate trovare il prossimo videogioco da mettere in wish list, se ancora non lo avete trovato.",

"Grazie e buoni gamemas!",

"Nintendogs: 2005 - simulatore di vita - piattaforme: nintendo DS - sviluppato e pubblicato da Nintendo."
    ]
  },
  4: {
    titolo: "La prima chicca di quest'anno: Pokemon Platino",
    immagine: "img/giorni/04.jpg",
    video: "https://youtu.be/x56w14G2C7w?si=jkJNCXAFjAe-0IcL",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "A questo punto mi immagino che molti di voi stiano esultando visto che ho messo un gioco di Pokemon, e direi anche che gioco! Ma tocca un’altra confessione, ovvero che non ho mai giocato un gioco di pokemon, o meglio non ho mai giocato più di un paio d’ore a un gioco di Pokemon…",

"Mi sono messa alla gogna mediatica, ma giuro che sto rimediando e portarlo nei Gamemas di quest’anno è la prova della mia redenzione.", 

"Ho amato guardare le serie animate ma i giochi mi sembravano sempre ripetitivi e alla lunga non li trovavo più divertenti, mentr il mio unico interesse erano solo le creature carine e coccolose. In questo modo però mi rendo conto di essermi persa tante nozioni e avventure che restano nei ricordi collettivi di tutti voi piccoli nerd all’ascolto, quindi visto che non è mai troppo tardi recupererò tante avventure nel mio percorso verso i ‘30.",

"Riconosco però una cosa ai giochi dei pokemon, le musiche stratosferiche che anche io che non ho giocato molto riconosco e ascolto felicemente in macchina, e mi riportano in mondi pieni di pericoli ma con il desiderio di affrontare ogni avventura.",

"Spero che questa piccola perla vi sia piaciuta e mi auguro che ora chi non lo ha giocato come me lo metta immediatamente in wish list!",

"Grazie e buoni Gamemas!",
      
"Pokemon Platino: 2008 - RPG - piattaforme: nintendo DS - sviluppato da Game Freak e pubblicato da Nintendo."    ]
  },
  5: {
    titolo: "Passiamo a Wii con la scimmia più famosa di nintendo",
    immagine: "img/giorni/05.jpg",
    video: "https://youtu.be/pPaUXrIsywE",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Se dovessi scegliere un personaggio famoso di Nintendo, molto forte e con diversi giochi con il suo nome di certo non sceglierei Donkey Kong, e infatto ci saranno altri giochi con quel personaggio in questi Gamemas, però è anche vero che questo evento annuale l’ho pensato sia per intrattenere voi sia per scoprire videogiochi, ed effettivamente non ho mai giocato un gioco dove il protagonista era Donkey Kong.", 

"Natale sarebbe stato un momento perfetto per portare in famiglia un platform come questo e chi sono io per tirarmi indietro dalla sfida e cercare di non perdere la vita dopo 3 minuti di gioco ? Sono consapevolmente una delulu nei videogiochi, mi piace evidentemente infilarmi in cose che sono più grandi di me, ma devo dire che i platform sono il genere di giochi che prediligo e quando ho visto questo titolo sullo scaffale non ho potuto che prendere in mano la mia Wii e iniziare a saltare come una scimmia.",

"Donkey Kong è sicuramente uno dei giochi perfetti da recuperare con dei bambini e per chi ama i platform e non disdegna i titoli in base ai personaggi, le musiche e le ambientazioni ovviamente sono sempre molto belle e forse è la sicurezza a cui mi sono aggrappata per iniziare a giocarlo.",

"Spero che questo primo titolo di Wii vi abbia raffiorato bei ricordi e vi abbia fatto venire voglia di tirare fuori la console per rigiocare con lei nelle vacanze di Natale.",

"Grazie e buoni Gamemas !",

"Donkey Kong Country Returns: 2010 - platform - piattaforme: Wii - sviluppato da Retro Studios e pubblicato da Nintendo."
    ]
  },
  6: {
    titolo: "Wii Sport Resort!",
    immagine: "img/giorni/06.jpg",
    video: "https://youtu.be/Tb1FGSggfvs",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon giorno stelline! Oggi vi porto uno dei giochi più giocati nella storia di Wii e che quest’anno ha trovato un seguito nella sorella minore switch 2, sto parlando di Wii Sport Resort, un gioco importante per la salute e causa di polsi doloranti.", 

"Credo che fosse uno dei primi giochi se non il gioco in dotazione con la console che ricevetti per la cresima, e piccolo aneddoto la mia Wii aveva un nome… Babbà al Rum. Non so se questo a livello psicologico voleva dire qualcosa di interessante per i risvolti futuri, sta di fatto che per i primi anni questa console ha messo d’accordo tutta la mia famiaglia sui videogiochi. Anche dal video gameplay si percepisce che Wii sport resort non lo giocavo da sola e a volte ero proprio quella seduta sul divano a guardare mio padre e mia sorella sfidarsi a colpi di nunchuk.", 

"Quelli sì che erano bei tempi…",

"Questo videogioco mi ha insegnato quanto fosse importante condividere le passioni con chi vivevo quotidianamente, anche se poi i miei gusti in termini di genere videoludico sono cambiati so che se chiedessi a mio papà una sfida a bowling su Wii Sport Resort non si tirerebbe indietro, anche solo per ritrovare le emozioni che vivevamo anni fa.",

"Spero che questa casellina vi abbia fatto venire voglia di sfidare qualche vostro vecchio amico o parente e che per natale possiate organizzare una sfita con Wii.",

"Grazie e buoni Gamemas!"
    ]
  },
  7: {
    titolo: "Preparate i motori con MArio Kart per Wii!",
    immagine: "img/giorni/07.jpg",
    video: "https://youtu.be/h1gWJNOrvBo",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buongiorno Stelline! Avete preparato i motori per una sfida all’ultimo KART?",

"Oggi rimaniamo ancora su Wii e quindi in casa Nintendo con un titolo che ha fatto litigare amicizie storiche quasi al pari del gioco da tavolo UNO, sto parlando di Mario Kart!", 

"Non ha bisogno di presentazioni questo titolo quindi passerò con il dire che è stato il mio secondo Mario Kart che ho provato, infatti il primo fu quello di Nintendo DS, e devo dire che è anche uno dei miei giochi preferiti di sempre. In realtà io non possedevo questo gioco e potevo solo provarlo a casa di una mia amichetta dell’epoca e praticamente passavamo letteralmente i pomeriggi con il volante in mano.",

"Ad oggi lo trovo il titolo perfetto per serate con amici e feste perchè è quasi impossibile trovare gente che non lo voglia giocare, ci sono le persone competitive che sono al primo posto con qualsiasi difficoltà e poi ci sono le persone come me che stanno infondo alla classifica ad ogni giro ma si divertono un mondo. Con il tempo i titoli sono diventati sempre più grandi, interessanti per le piste e anche per i personaggi giocabili. Non importa quale titolo della serie sia sappi che io accetterò la sfida!",

"Mi sembrano ovvi i motivi per cui vi ho portato Mario Kart per Wii in questi Gamemas, spero solo che in questo modo viv venga voglia di chiamare qualche amico per riprendere il volante in mano e passare una bella serata da party game!",

"Grazie e buoni Gamemas!"
    ]
  },
  8: {
    titolo: "Un giorno speciale per un titolo speciale: Animal Crossing",
    immagine: "img/giorni/08.jpg",
    video: "https://youtu.be/QKp-HG2UrE0",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buongiorno Stelline! Con quale gioco meraviglioso vi ho svegliato questa mattina? Direi IL gioco perfetto per tutti e perfetto per questo periodo… Signore e signori sto parlando di Animal Crossing!",

"Per il giorno dell’Immacolata ho pensato molto se mettere un gioco che facesse tanto rumore o uno a cui io sono particolarmente legata e alla fine quando ho trovato Animal Crossing Let’s go to the City su uno scaffale di un negozio di videogiochi usati ho urlato “ deve essere lui!”. Quindi eccoci qui a scartare un gioco della serie più amata dai cozy gamer dai tempi del Nintendo 64.",

"Personalmente il titolo che vi ho portato non l’ho mai giocato ma ho divorato il titolo precedente per nintendo DS, quindi il video sarà prorpio una prima volta e ammetto che la scusa del calendario l’ho presa per comprare questo titolo e completare la mia collezione di giochi Animal Crossing.", 

"Comprendo che questo non sia un gioco dal gameplay interessante e che non ti fa evolvere in una storia costruita, ma credo che sia uno dei miei giochi preferiti prorpio per la sua calma e la sua ritualità nel portare avanti azioni normalissime. Non è un gioco che pretende, ma un gioco che ti rispetta, che segue i tuoi tempi e che a volte ti insegna ad apprezzare le piccole cose della vita. Tranne le tasse, quelle le odi sia nella vita vera sia in quella virtuale.",

"Negli anni l’evoluzione mi ha accompagnata in diverse fasi della vita e anche oggi sceglierei sempre un titolo di Animal Crossing per spezzare sia momenti quotidiani difficili sia altri titoli più strutturati e complessi. Questo giorno l’ho voluto dedicare a una serie importantissima per la mia crescita videoludica ed è stata rappresentata da un titolo che stranamente non avevo, che ho amato riscoprire e su una console che ancora oggi reputo LA console per famiglie.",

"Questo tiolo è perfetto se volete far approcciare i bambini più piccoli al mondo videoludico, in un mondo virtuale sicuro ma non senza responsabilità, che insegna la ritualità, l’organizzazione e la curiosità nell’esplorare le piccole cose che ci stanno accanto, chiedendoci cos’è una costellazione piuttosto che un fossile trovato in una buca.",

"Spero che voi abbiate giocato ad Animal Crossing let’s go to the City e nel caso contrario lo vogliate recuperare assieme a me!",

"Grazie e buoni Gamemas!"
    ]
  },
  9: {
    titolo: "Il gioco che non ti aspettavi ma che ti meritavi",
    immagine: "img/giorni/09.jpg",
    video: "https://youtu.be/GR4bDlbfTik",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buongiorno stelline! Oggi porto il gioco meme di questa stagione di Gamemas ovvero il videogioco di Shrek terzo, rimanendo sempre in casa Nintendo Wii.",

"Siamo all’ultimo Gamemas su questa console e mi sembrava giusto portare un gioco meme e quale migliore occasione per provare questo titolo. Shrek ha segnato intere generazioni con meme e prese in giro alle classiche favole, creando paradossalmente un mondo con un suo linguaggio che oggi alla sola visione di un frame del film ridiamo.",

"Credo che sia uno dei film che guardo più spesso all’anno, ma non avevo mai provato un gioco che portasse me stessa dentro a quel mondo di creature fatate e easter egg in ogni angolo.",

"Voglio spendere poche parole così che possiate godervi il video, ma se ancora non lo avete giocato questo è il titolo perfetto da regalare se volete far sbellicare dalle risate un nerd millennial o se volete per una volta giocare qualcosa che sa come non prendersi sul serio.",

"Grazie e buoni Gamemas!"
    ]
  },
  10: {
    titolo: "Il primo gioco di PS3!",
    immagine: "img/giorni/10.jpg",
    video: "https://youtu.be/KLqOn33bidM",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buongiorno stelline! Oggi è un giorno di passaggio, da casa Nintendo tornamo a Sony con PlayStation 3 e un titolo che secondo me molti di voi conoscete già, o almeno conoscete la saga, sto parlando di Ratchet e Clank.",

"Con Armi di distruzione ho voluto dare il via al nuovo capitolo del nostro percorso che attraversa generazioni videoulidiche e tecniche, un titolo di una serie di giochi che è arrivato fino a PS5 ma che io ho scoperto solo da qualche anno. Non avendo avuto altre console di casa Sony nel corso del tempo mi sono persa diversi titoli e uno di quelli che probabilmente mi sarebbe piaciuto l’ho recuperato grazie a questi Gamemas.",

"Seppur il mio gameplay patre direttamente dall’ultimo salvataggio (il gioco non è mio) mi sono trovata quasi subito pronta ad affrontare le minacce, questo sintomo anche delle meccaniche già presentate da altri giochi dello stesso genere. Quello che cambia sono i personaggi e le ambientazioni, che sono molto gradite agli amanti dello spazio e della fantascienza più tecnologica.",

"Vi lascio al video che rappresenta bene una “mia prima volta” su PS3 e spero che le vostre wish list stiano diventando sempre più lunghe.",

"Grazie e buoni Gamemas!"
    ]
  },
  11: {
    titolo: "Un gioco Lego non può mancare: Lego Batman 2",
    immagine: "img/giorni/11.jpg",
    video: "https://youtu.be/q3JXtA-JTk4",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buongiorno Stelline! Come ogni anni praticamente devo portare un videogioco della serie LEGO, prima o poi farò anche un’intero Gamemas dedicato a questo particolare tema. Per la prima volta però ne porto uno coop a tema super eroi!",

"Della serie videogiochi LEGO amo il fatto che oltre alla storia, che spesso è già stata vista su media diversi, vengano integrate meccaniche e interazioni prorpie del concetto di gioco fisico. I lego restano i mattoncini che con la creatività possono trasformarsi in mille cose diverse, pur partendo da una cosa semplicissima. Questo aspetto per me è affascinante in questi titoli, portando il giocatore a esplorare la storia con un livello di creatività molto presente.",

"Purtroppo non sono riuscita a giocare la modalità coop, ma me lo riserverò sicuramente per una prossima partita.",

"Spero che il video vi piaccia e vi faccia tornare la volgia di scopire nuove avventure anche su titoli passati.",

"Grazie e buoni Gamemas!"
    ]
  },
  12: {
    titolo: "Un gioco che ha fatto la storia",
    immagine: "img/giorni/12.jpg",
    video: "https://youtu.be/LgfXwoWgOxo",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buongiorno stelline! Siamo a metà calendario dell’avvento e vi ho portato già diversi titoli che hanno fatto la storia, o meglio la mia personale storia, dei videogiochi e un titolo che mi ha sempre affascinato è Assassin’s Creed, quindi oggi ripercorriamo la storia fino ad arrivare al primissimo Assassin’s Creed con le avventure di Altair.",

"Il primo gioco che ho mai giocato di questa saga è stato il gioco di Ezio, che ho anche portato in live quest’anno, e la cosa che mi ha affascinato di più è stata la ricostruzione storica, non precisa e perfetta, ma immersiva e accogliente. Non mi importava tanto della storia del protagonista, ma di come si intersecava nelle vicende storiche e nei personaggi che anni prima studiavo sui libri di scuola e mi sembravano figure b-dimensionali, mentre qui ho avuto la possibilità di parlare, interagire e conoscere in modo più approfondito il personaggio che nella realtà è stata una persona reale.",

"Non avendo mai recuperato altri giochi, oltre la Ezio collection, ho voluto portare la bellezza di questo gioco nei gamemas di quest’anno, non solo riesumando il primo titolo per PS3, ma domani avrete anche l’assaggio di un’altro titolo che ha portato diversi giocatori a provarlo e rigiocarlo anche di recente.",

"Io spero che Assassin’s Creed sia già tra i giochi giocati e che lo vogliate riscoprire magari con occhi diversi.",

"Grazie e buoni Gamemas!"
    ]
  },
  13: {
    titolo: "Il ritorno del gioco che ha fatto la storia",
    immagine: "img/giorni/13.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  14: {
    titolo: "Si comincia!",
    immagine: "img/giorni/14.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  15: {
    titolo: "Si comincia!",
    immagine: "img/giorni/15.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  16: {
    titolo: "Si comincia!",
    immagine: "img/giorni/16.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  17: {
    titolo: "Si comincia!",
    immagine: "img/giorni/17.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  18: {
    titolo: "Si comincia!",
    immagine: "img/giorni/18.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  19: {
    titolo: "Si comincia!",
    immagine: "img/giorni/19.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  20: {
    titolo: "Si comincia!",
    immagine: "img/giorni/20.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  21: {
    titolo: "Si comincia!",
    immagine: "img/giorni/21.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  22: {
    titolo: "Si comincia!",
    immagine: "img/giorni/22.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  23: {
    titolo: "Si comincia!",
    immagine: "img/giorni/23.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  24: {
    titolo: "Si comincia!",
    immagine: "img/giorni/24.jpg",
    video: "",                                  // es. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    articolo: [
      "Buon primo dicembre! Qui va il testo dell'articolo dedicato alla sorpresa di oggi.",
      "Ogni riga di questa lista diventa un paragrafo."
    ]
  },
  25: {
    titolo: "Buon Natale!",
    immagine: "img/giorni/25.jpg",
    video: "",
    articolo: ["L'ultima sorpresa: buon Natale a tutti!"],
    link: ""
  }
  // 2: { titolo: "...", immagine: "img/giorni/02.jpg", video: "...", articolo: ["..."] },
};
/* ======================================================================== */
