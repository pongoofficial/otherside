export const WEEK = ["Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato","Domenica"];
export const CHANNELS = ["TikTok","Instagram","YouTube","WhatsApp","Facebook","X","Snapchat"];

// === CATALOGS FOR FORMS ===

export const HOUSES = [
  { name:"Stanza in affitto", emoji:"🛏️", price:200, monthly:200, desc:"Una stanza piccola in un appartamento condiviso" },
  { name:"Monolocale", emoji:"🏠", price:15000, monthly:400, desc:"Un piccolo monolocale in periferia" },
  { name:"Bilocale", emoji:"🏡", price:45000, monthly:600, desc:"Bilocale con cucina e camera da letto" },
  { name:"Appartamento medio", emoji:"🏢", price:120000, monthly:800, desc:"3 stanze, bagno, cucina, balcone" },
  { name:"Appartamento grande", emoji:"🏢", price:250000, monthly:1200, desc:"4 stanze, 2 bagni, terrazza, zona residenziale" },
  { name:"Attico", emoji:"🌇", price:500000, monthly:2000, desc:"Attico panoramico con terrazza e vista città" },
  { name:"Villa piccola", emoji:"🏡", price:800000, monthly:3000, desc:"Villa con giardino e garage" },
  { name:"Villa grande", emoji:"🏰", price:1500000, monthly:5000, desc:"Villa con piscina, giardino enorme, 3 piani" },
  { name:"Mansion", emoji:"🏛️", price:5000000, monthly:10000, desc:"Mansion di lusso con staff, piscina, campo da tennis" },
  { name:"Reggia", emoji:"👑", price:20000000, monthly:30000, desc:"Una reggia. Hai vinto la vita." },
];

export const RESTAURANTS = [
  { name:"Fast Food", emoji:"🍔", type:"economico", dishes:[
    {name:"Hamburger",price:5,hunger:20,energy:10},{name:"Patatine",price:3,hunger:10,energy:5},
    {name:"Menu completo",price:8,hunger:35,energy:15},{name:"Bibita",price:2,hunger:0,energy:5,thirst:30}
  ]},
  { name:"Pizzeria", emoji:"🍕", type:"medio", dishes:[
    {name:"Pizza Margherita",price:8,hunger:30,energy:15},{name:"Pizza speciale",price:12,hunger:35,energy:18},
    {name:"Antipasto misto",price:7,hunger:15,energy:8},{name:"Tiramisù",price:5,hunger:10,energy:8},{name:"Birra/Bibita",price:4,hunger:0,energy:5,thirst:35}
  ]},
  { name:"Trattoria", emoji:"🍝", type:"medio", dishes:[
    {name:"Pasta al ragù",price:10,hunger:35,energy:18},{name:"Lasagna",price:12,hunger:40,energy:20},
    {name:"Cotoletta e patatine",price:14,hunger:40,energy:20},{name:"Insalatona",price:9,hunger:20,energy:12},{name:"Acqua/Vino",price:3,hunger:0,energy:3,thirst:35}
  ]},
  { name:"Ristorante giapponese", emoji:"🍣", type:"medio-alto", dishes:[
    {name:"Sushi misto 12pz",price:18,hunger:30,energy:15},{name:"Ramen",price:14,hunger:35,energy:18},
    {name:"Tempura",price:12,hunger:25,energy:12},{name:"Sashimi premium",price:25,hunger:30,energy:15},{name:"Tè verde/Sake",price:5,hunger:0,energy:5,thirst:30}
  ]},
  { name:"Ristorante di lusso", emoji:"🥂", type:"lusso", dishes:[
    {name:"Degustazione 5 portate",price:80,hunger:50,energy:30},{name:"Filetto con tartufo",price:60,hunger:45,energy:25},
    {name:"Astice alla griglia",price:70,hunger:40,energy:22},{name:"Dessert dello chef",price:20,hunger:15,energy:10},{name:"Champagne",price:30,hunger:0,energy:8,thirst:35}
  ]},
  { name:"Street Food", emoji:"🌮", type:"economico", dishes:[
    {name:"Panino",price:4,hunger:20,energy:10},{name:"Kebab",price:6,hunger:30,energy:15},
    {name:"Piadina",price:5,hunger:25,energy:12},{name:"Gelato",price:3,hunger:5,energy:5},{name:"Succo di frutta",price:3,hunger:0,energy:5,thirst:30}
  ]},
];

export const PETS = [
  { species:"Cane (piccolo)", emoji:"🐕", price:300, monthly:50, flag:"gotDog" },
  { species:"Cane (grande)", emoji:"🦮", price:500, monthly:80, flag:"gotDog" },
  { species:"Gatto", emoji:"🐈", price:200, monthly:35, flag:"gotCat" },
  { species:"Coniglio", emoji:"🐇", price:80, monthly:20, flag:"gotPet" },
  { species:"Criceto", emoji:"🐹", price:30, monthly:10, flag:"gotPet" },
  { species:"Pesce rosso", emoji:"🐟", price:15, monthly:5, flag:"gotPet" },
  { species:"Pappagallo", emoji:"🦜", price:150, monthly:25, flag:"gotExoticPet" },
  { species:"Tartaruga", emoji:"🐢", price:60, monthly:10, flag:"gotPet" },
  { species:"Serpente", emoji:"🐍", price:200, monthly:20, flag:"gotExoticPet" },
  { species:"Iguana", emoji:"🦎", price:250, monthly:30, flag:"gotExoticPet" },
];

export const VEHICLES = [
  { name:"Bicicletta", emoji:"🚲", price:200, flag:"boughtBike" },
  { name:"Bici elettrica", emoji:"🚲", price:800, flag:"boughtBike" },
  { name:"Monopattino elettrico", emoji:"🛴", price:400, flag:"boughtScooter" },
  { name:"Motorino 50cc", emoji:"🛵", price:2000, flag:"boughtScooter", needsLicense:false },
  { name:"Moto 125cc", emoji:"🏍️", price:4000, flag:"boughtScooter", needsLicense:true },
  { name:"Auto usata", emoji:"🚗", price:5000, flag:"boughtCar", needsLicense:true },
  { name:"Auto nuova", emoji:"🚙", price:20000, flag:"boughtCar", needsLicense:true },
  { name:"Auto sportiva", emoji:"🏎️", price:80000, flag:"boughtLuxCar", needsLicense:true },
  { name:"SUV di lusso", emoji:"🚘", price:60000, flag:"boughtLuxCar", needsLicense:true },
  { name:"Supercar", emoji:"🏎️", price:300000, flag:"boughtLuxCar", needsLicense:true },
];

export const GYM_TYPES = [
  { name:"Palestra base", emoji:"🏋️", monthly:30, desc:"Attrezzi base, pesi, tapis roulant" },
  { name:"Palestra completa", emoji:"💪", monthly:50, desc:"Tutti gli attrezzi, corsi di gruppo, spogliatoi" },
  { name:"Centro sportivo", emoji:"🏊", monthly:80, desc:"Palestra + piscina + campi da tennis/calcetto" },
  { name:"Gym premium", emoji:"⭐", monthly:120, desc:"Personal trainer, spa, sauna, classi VIP" },
];

export const TECH_SHOP = [
  { name:"Telefono base", emoji:"📱", price:150, flag:"boughtPhone" },
  { name:"Telefono medio", emoji:"📱", price:400, flag:"boughtPhone" },
  { name:"iPhone/Samsung top", emoji:"📱", price:1200, flag:"boughtPhone" },
  { name:"Console (Switch)", emoji:"🎮", price:300, flag:"boughtConsole" },
  { name:"Console (PS5/Xbox)", emoji:"🎮", price:500, flag:"boughtConsole" },
  { name:"Laptop base", emoji:"💻", price:500, flag:"boughtPC" },
  { name:"Laptop gaming", emoji:"💻", price:1500, flag:"boughtPC" },
  { name:"PC fisso gaming", emoji:"🖥️", price:2000, flag:"boughtPC" },
  { name:"Tablet", emoji:"📲", price:400, flag:"boughtPhone" },
  { name:"Cuffie wireless", emoji:"🎧", price:100, flag:null },
  { name:"Smartwatch", emoji:"⌚", price:250, flag:null },
  { name:"Fotocamera", emoji:"📷", price:800, flag:null },
];

export const CASINO_GAMES = [
  { name:"Slot Machine", emoji:"🎰", minBet:5, maxBet:500, odds:0.4 },
  { name:"Roulette", emoji:"🎡", minBet:10, maxBet:1000, odds:0.48 },
  { name:"Blackjack", emoji:"🃏", minBet:10, maxBet:2000, odds:0.49 },
  { name:"Poker", emoji:"♠️", minBet:50, maxBet:5000, odds:0.45 },
  { name:"Gratta e Vinci", emoji:"🎫", minBet:2, maxBet:20, odds:0.3 },
];

export const FUN_ACTIVITIES = [
  { name:"Cinema", emoji:"🎬", price:10, energy:10, flag:"wentCinema" },
  { name:"Bowling", emoji:"🎳", price:12, energy:8, flag:"wentBowling" },
  { name:"Escape Room", emoji:"🔐", price:20, energy:5, flag:"didEscapeRoom" },
  { name:"Parco divertimenti", emoji:"🎢", price:35, energy:15, flag:"wentAmusementPark" },
  { name:"Partita allo stadio", emoji:"⚽", price:30, energy:10, flag:"wentStadium" },
  { name:"Concerto", emoji:"🎵", price:50, energy:12, flag:"wentConcert" },
  { name:"Karting", emoji:"🏎️", price:25, energy:8, flag:"raced" },
  { name:"Paintball", emoji:"🔫", price:20, energy:5, flag:null },
  { name:"Laser tag", emoji:"🔦", price:15, energy:5, flag:null },
  { name:"Acquapark", emoji:"🌊", price:25, energy:12, flag:"waterSports" },
];

// 25 vacation destinations with daily base cost and attractions
export const VACATION_COUNTRIES = [
  { name:"Italia (mare)", emoji:"🇮🇹", daily:60, attractions:["Spiaggia libera","Stabilimento balneare","Passeggiata lungomare","Gelateria artigianale","Mercato del pesce","Gita in barca","Aperitivo al tramonto","Visita borgo antico"] },
  { name:"Italia (montagna)", emoji:"🏔️", daily:55, attractions:["Escursione in quota","Rifugio alpino","Lago di montagna","Funivia panoramica","Cascata nascosta","Malghe e formaggi","Trekking nel bosco","Osservazione stelle"] },
  { name:"Spagna", emoji:"🇪🇸", daily:70, attractions:["Sagrada Familia","Spiaggia Barceloneta","Tapas bar","Flamenco show","Park Güell","Mercato La Boqueria","Plaza Mayor","Alhambra"] },
  { name:"Francia", emoji:"🇫🇷", daily:85, attractions:["Torre Eiffel","Louvre","Champs-Élysées","Montmartre","Croissant al caffè","Versailles","Moulin Rouge","Crociera sulla Senna"] },
  { name:"Grecia", emoji:"🇬🇷", daily:55, attractions:["Acropoli","Spiaggia di Santorini","Taverna greca","Tramonto a Oia","Tempio di Poseidone","Mykonos","Snorkeling","Cibo greco tradizionale"] },
  { name:"Inghilterra", emoji:"🇬🇧", daily:90, attractions:["Big Ben","Tower Bridge","British Museum","Buckingham Palace","Fish & chips","Camden Market","Hyde Park","London Eye"] },
  { name:"Germania", emoji:"🇩🇪", daily:75, attractions:["Porta di Brandeburgo","Muro di Berlino","Birreria bavarese","Castello di Neuschwanstein","Mercatino di Natale","Foresta Nera","Museo Mercedes","Pretzel gigante"] },
  { name:"Olanda", emoji:"🇳🇱", daily:70, attractions:["Canali di Amsterdam","Van Gogh Museum","Mulini a vento","Quartiere a luci rosse","Tulipani di Keukenhof","Biciclettata","Formaggio Gouda","Anne Frank House"] },
  { name:"Portogallo", emoji:"🇵🇹", daily:50, attractions:["Torre di Belém","Pastéis de nata","Tram 28 Lisbona","Spiagge dell'Algarve","Porto e vino","Fado show","Ponte 25 de Abril","Mercato Time Out"] },
  { name:"Croazia", emoji:"🇭🇷", daily:45, attractions:["Mura di Dubrovnik","Laghi di Plitvice","Spiaggia Zlatni Rat","Set Game of Thrones","Isola di Hvar","Cibo dalmata","Split e Palazzo Diocleziano","Kayak nel mare"] },
  { name:"Turchia", emoji:"🇹🇷", daily:40, attractions:["Hagia Sophia","Cappadocia mongolfiera","Grand Bazaar","Kebab turco","Pamukkale","Bagno turco","Bosforo in battello","Baklava tradizionale"] },
  { name:"Egitto", emoji:"🇪🇬", daily:35, attractions:["Piramidi di Giza","Sfinge","Crociera sul Nilo","Valle dei Re","Museo Egizio","Bazaar di Khan el-Khalili","Tempio di Luxor","Diving nel Mar Rosso"] },
  { name:"Marocco", emoji:"🇲🇦", daily:30, attractions:["Medina di Marrakech","Deserto del Sahara","Riad tradizionale","Souk colorato","Tajine e couscous","Cascate di Ouzoud","Moschea Hassan II","Giro in cammello"] },
  { name:"USA (New York)", emoji:"🇺🇸", daily:120, attractions:["Statua della Libertà","Times Square","Central Park","Empire State Building","Brooklyn Bridge","Broadway show","Hot dog a Manhattan","MoMA museo"] },
  { name:"USA (California)", emoji:"🌴", daily:110, attractions:["Hollywood Sign","Spiaggia di Santa Monica","Golden Gate Bridge","Disneyland","Silicon Valley tour","In-N-Out Burger","Venice Beach","Universal Studios"] },
  { name:"Giappone", emoji:"🇯🇵", daily:100, attractions:["Tempio Sensō-ji","Monte Fuji","Sushi autentico","Shibuya Crossing","Centro Pokémon","Monastero zen","Robot Restaurant","Giardino imperiale"] },
  { name:"Thailandia", emoji:"🇹🇭", daily:30, attractions:["Tempio del Buddha di Smeraldo","Spiaggia Maya Bay","Street food thai","Mercato galleggiante","Massaggio thai","Elefanti santuario","Full Moon Party","Pad Thai originale"] },
  { name:"Australia", emoji:"🇦🇺", daily:95, attractions:["Opera House Sydney","Grande Barriera Corallina","Uluru","Bondi Beach","Koala sanctuary","Surf lesson","BBQ australiano","Sydney Harbour Bridge"] },
  { name:"Brasile", emoji:"🇧🇷", daily:55, attractions:["Cristo Redentore","Copacabana","Carnevale di Rio","Foresta amazzonica","Capoeira","Churrascaria","Ipanema","Cascate di Iguazú"] },
  { name:"Messico", emoji:"🇲🇽", daily:40, attractions:["Chichén Itzá","Spiaggia di Cancún","Tacos al pastor","Cenote sacro","Frida Kahlo Museum","Día de los Muertos","Tequila tasting","Mariachi band"] },
  { name:"Dubai", emoji:"🇦🇪", daily:130, attractions:["Burj Khalifa","Dubai Mall","Desert safari","Palm Jumeirah","Gold Souk","Ski Dubai","Fountain show","Brunch di lusso"] },
  { name:"Maldive", emoji:"🏝️", daily:150, attractions:["Bungalow sull'acqua","Snorkeling con mante","Tramonto in spiaggia","Cena sotto le stelle","Spa sul mare","Immersione coralli","Delfini al tramonto","Pesca tradizionale"] },
  { name:"Islanda", emoji:"🇮🇸", daily:100, attractions:["Aurora boreale","Blue Lagoon","Geyser Strokkur","Cascata Gullfoss","Whale watching","Ghiacciaio","Vulcano attivo","Hot spring naturale"] },
  { name:"Corea del Sud", emoji:"🇰🇷", daily:65, attractions:["Palazzo Gyeongbokgung","K-pop experience","Korean BBQ","Gangnam district","DMZ tour","Tempio Bulguksa","Mercato Myeongdong","PC bang gaming"] },
  { name:"Norvegia", emoji:"🇳🇴", daily:110, attractions:["Fiordi norvegesi","Aurora boreale","Trolltunga","Bergen colorata","Salmone fresco","Crociera fiordi","Capo Nord","Villaggio vichingo"] },
];

// PLANNER SCUOLA (OBBLIGATORIO)
export const SCHOOL_PLANNER = {
  "Lunedì":   ["Musica (teoria)","Inglese","Lingua 2 (Tedesco/Francese)","Educazione fisica","Arte (teoria)","Arte (pratica)"],
  "Martedì":  ["Italiano","Storia","Matematica","Matematica","Tecnologia (informatica)","Tecnologia"],
  "Mercoledì":["Italiano","Italiano","Geografia","Musica (pratica)","Matematica","Scienze"],
  "Giovedì":  ["Italiano","Storia","Inglese","Lingua 2 (Ted/Fra/Spa)","Religione","Educazione fisica"],
  "Venerdì":  ["Italiano","Italiano","Geografia","Inglese","Matematica","Scienze"],
  "Sabato":   [],
  "Domenica": []
};

export const game = {
  mode: null,
  age: null,

  day: 1,
  weekdayIndex: 0,
  clock: "07:00",

  parentsTrust: 60,
  reputation: 50,

  moneyActive: false,
  money: 0,

  socialActive: false,
  social: Object.fromEntries(CHANNELS.map(c => [c, 0])),
  // Channel profiles: { "TikTok": { name: "MioCanale", desc: "...", category: "...", avatar: "emoji/url" }, ... }
  socialProfiles: {},
  // Post history: [ { platform, title, desc, likes, comments, views, day }, ... ]
  socialPosts: [],
  // Businesses: [ { id: "b1", name: "Bar da Mario", type: "locale", investment: 5000, revenue: 0, expenses: 0, details: "..." }, ... ]
  businesses: [],
  // Loans: [ { amount: 10000, toRepay: 13000, repaid: 0, dayTaken: 5, deadline: 35 }, ... ]
  loans: [],

  abilities: {},

  // Survival & health
  health: 100,        // 0-100, player health (0 = dead)
  hunger: 100,        // 100 = full, 0 = starving
  thirst: 100,        // 100 = hydrated, 0 = dehydrated
  lastMealTime: null,  // "HH:MM" of last meal
  lastDrinkTime: null, // "HH:MM" of last drink
  lastMealDay: null,   // day number of last meal
  lastDrinkDay: null,  // day number of last drink
  alive: true,

  // Crime & law enforcement
  wantedLevel: 0,     // 0-5 (0=clean, 1=sospetto, 2=ricercato, 3=molto ricercato, 4=pericoloso, 5=nemico pubblico)
  inPrison: false,
  prisonUntilDay: null,

  // Parents financial system (hidden from player)
  parentsMoney: 100000, // €100,000 combined — NOT shown to player

  // NPC trust system
  npcTrust: {},       // { "NomePG": 0-100 }

  register: {
    homework: [],
    grades: [],
    notes: []
  },

  classmates: [],
  crushId: null,

  // XP & Level system
  xp: 0,
  level: 1,

  // Energy system (0-100)
  energy: 100,

  // Missions: [ { id: "m1", text: "...", completed: false, xpReward: 50 }, ... ]
  missions: [],
  completedMissions: [],

  // Fame/success (based on followers)
  fame: 0, // 0=sconosciuto, 1=qualcuno ti guarda, 2=ti riconoscono, 3=famoso, 4=star, 5=leggenda

  // Vacation system
  onVacation: false,
  vacationData: null, // { country, style, days, dayStart, dailyCost, visits: [{name,day}], totalCost }
  // Diary: [ { country, emoji, style, days, dayStart, dayEnd, visits: [{name,day}], totalCost }, ... ]
  vacationDiary: [],

  // House: { name, type, price, desc, emoji }
  house: null,
  // Pet: { name, species, emoji, dayAdopted }
  pet: null,
  // Vehicle: { name, type, price, emoji }
  vehicle: null,
  // Gym: { type, monthlyFee, dayJoined }
  gym: null,

  // Tutorial system
  tutorial: false, // true if tutorial active
  tutorialDay: 0,  // which tutorial day (1=normale, 2=crimine, 3=creativo, 0=done)

  // Relationships
  bestFriend: null,  // NPC name
  partner: null,     // NPC name (fidanzato/a)
  rival: null,       // NPC name

  // Avatar
  avatar: { emoji:"🧑", hair:"normale", outfit:"casual" },

  // Life score (calculated at death)
  lifeScore: 0,
  pastLives: [], // [{score, day, level, cause}]
};

// --- time utils ---
export function hhmmToMinutes(hhmm){
  const m = String(hhmm||"").match(/^(\d{2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]), mm = Number(m[2]);
  if (!Number.isFinite(h) || !Number.isFinite(mm)) return null;
  return h*60 + mm;
}

export function minutesToHHMM(mins){
  const h = Math.floor(mins/60) % 24;
  const m = mins % 60;
  return String(h).padStart(2,"0") + ":" + String(m).padStart(2,"0");
}

export function getWeekday(){
  return WEEK[game.weekdayIndex];
}

export function isSchoolDay(){
  const d = getWeekday();
  return d !== "Sabato" && d !== "Domenica";
}

export function isSchoolTimeByClock(){
  if (game.age == null || game.age > 18) return false;
  if (!isSchoolDay()) return false;
  const mins = hhmmToMinutes(game.clock);
  if (mins == null) return false;
  return mins >= 8*60 && mins < 14*60;
}

// Ritorna ora di lezione / intervallo in base all'orario
export function schoolSlotByClock(){
  const mins = hhmmToMinutes(game.clock);
  if (mins == null) return null;
  if (mins < 8*60 || mins >= 14*60) return null;

  const blocks = [
    {i:1, start: 8*60+0,  end: 8*60+55},
    {i:0, start: 8*60+55, end: 9*60+0,  break:true, label:"Intervallo (5 min)"},
    {i:2, start: 9*60+0,  end: 9*60+55},
    {i:3, start:10*60+0,  end:10*60+35},
    {i:0, start:10*60+35, end:10*60+55, break:true, label:"Intervallo (20 min)"},
    {i:4, start:10*60+55, end:11*60+50},
    {i:5, start:11*60+50, end:12*60+45},
    {i:6, start:12*60+45, end:13*60+40},
    {i:0, start:13*60+40, end:14*60+0,  break:true, label:"Fine lezioni / corridoi"}
  ];

  for (const b of blocks){
    if (mins >= b.start && mins < b.end) return b;
  }
  return null;
}

// --- classmates ---
export function ensureClassmates(){
  if (game.classmates.length === 20) return;

  const male = ["Luca","Marco","Diego","Matteo","Davide","Edoardo","Tommaso","Riccardo","Samuele","Nicolò","Gabriele","Alessio","Federico","Andrea","Pietro","Simone","Giulio","Michele"];
  const female = ["Giulia","Sofia","Martina","Aurora","Alice","Giorgia","Chiara","Emma","Greta","Beatrice","Elisa","Noemi","Sara","Francesca","Marta","Irene","Camilla","Asia"];

  const traits = ["timido","socievole","ironico","competitivo","studioso","ribelle","creativo","sportivo","ansioso","leader","tranquillo","impulsivo"];
  const hobbies = ["calcio","basket","disegno","musica","videogiochi","lettura","TikTok","cucina","skate","danza","fotografia","programmazione","moda","palestra","YouTube","chitarra","nuoto","teatro"];
  const styles = ["nerd con occhiali","sempre in tuta","vestito alla moda","look alternativo","sportivo","casual","dark","colorato","minimal"];

  function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

  const used = new Set();
  const out = [];

  function makeClassmate(gender){
    const namePool = gender === "F" ? female : male;
    let name;
    do { name = pick(namePool); } while (used.has(name));
    used.add(name);
    return {
      id: "c" + out.length,
      name,
      gender,
      trait: pick(traits),
      hobby: pick(hobbies),
      style: pick(styles),
      rep: 50
    };
  }

  // 10 ragazze + 10 ragazzi
  for (let i = 0; i < 10; i++) out.push(makeClassmate("F"));
  for (let i = 0; i < 10; i++) out.push(makeClassmate("M"));

  game.classmates = out;
  game.crushId = out[Math.floor(Math.random()*out.length)].id;
}

// --- stats helpers ---
export function followersTotal(){
  return Object.values(game.social).reduce((a,b)=>a+b,0);
}

export function resetGameState(){
  game.mode = null;
  game.age = null;
  game.day = 1;
  game.weekdayIndex = 0;
  game.clock = "07:00";
  game.parentsTrust = 60;
  game.reputation = 50;
  game.moneyActive = false;
  game.money = 0;
  game.socialActive = false;
  game.social = Object.fromEntries(CHANNELS.map(c => [c, 0]));
  game.socialProfiles = {};
  game.socialPosts = [];
  game.businesses = [];
  game.loans = [];
  game.abilities = {};
  // Survival & health
  game.health = 100;
  game.hunger = 100;
  game.thirst = 100;
  game.lastMealTime = null;
  game.lastDrinkTime = null;
  game.lastMealDay = null;
  game.lastDrinkDay = null;
  game.alive = true;
  // Crime & law
  game.wantedLevel = 0;
  game.inPrison = false;
  game.prisonUntilDay = null;
  // NPC trust
  game.npcTrust = {};
  game.parentsMoney = 100000;
  game.register = { homework: [], grades: [], notes: [] };
  game.classmates = [];
  game.crushId = null;
  game.xp = 0;
  game.level = 1;
  game.energy = 100;
  game.missions = [];
  game.completedMissions = [];
  game.fame = 0;
  game.onVacation = false;
  game.vacationData = null;
  game.vacationDiary = [];
  game.house = null;
  game.pet = null;
  game.vehicle = null;
  game.gym = null;
  game.tutorial = false;
  game.tutorialDay = 0;
  game.bestFriend = null;
  game.partner = null;
  game.rival = null;
  game.avatar = { emoji:"🧑", hair:"normale", outfit:"casual" };
  generateMissions();
  ensureClassmates();
}

// --- XP & Level ---
export function xpForLevel(lvl){
  if (lvl <= 1) return 0;
  // LV10=250, LV50=3K, LV100=9K, LV250=38K, LV500=105K, LV999=280K
  return Math.floor(25 * Math.pow(lvl - 1, 1.35));
}

export function addXP(amount){
  if (!Number.isFinite(amount) || amount <= 0) return;
  game.xp += amount;
  while (game.level < 999) {
    const needed = xpForLevel(game.level + 1);
    if (game.xp >= needed) {
      game.level++;
    } else {
      break;
    }
  }
}

// Auto-calculate XP from game state each turn
export function recalcXP(){
  let totalXP = 0;

  // XP from abilities — logarithmic, capped at 50K
  const abilityPts = Object.values(game.abilities || {}).reduce((a,b) => a + b, 0);
  totalXP += Math.min(50000, Math.floor(abilityPts > 0 ? Math.log10(abilityPts + 1) * 500 : 0));

  // XP from followers — logarithmic, capped at 30K
  const fTotal = followersTotal();
  totalXP += Math.min(30000, Math.floor(fTotal > 0 ? Math.log10(fTotal + 1) * 2000 : 0));

  // XP from businesses — per business cap, total capped at 20K
  let bizXP = 0;
  for (const b of (game.businesses || [])) {
    bizXP += Math.min(2000, Math.floor((b.revenue || 0) > 0 ? Math.log10((b.revenue||0) + 1) * 300 : 0));
  }
  totalXP += Math.min(20000, bizXP);

  // XP from completed missions — this is the MAIN XP source
  for (const m of (game.completedMissions || [])) {
    totalXP += m.xpReward || 0;
  }

  // XP from days played — logarithmic, capped at 15K
  totalXP += Math.min(15000, Math.floor(game.day > 0 ? Math.log10(game.day + 1) * 3000 : 0));

  // XP from money — logarithmic, capped at 10K
  const money = Number(game.money || 0);
  totalXP += Math.min(10000, Math.floor(money > 0 ? Math.log10(money + 1) * 1000 : 0));

  game.xp = totalXP;
  // Recalc level
  game.level = 1;
  while (game.level < 999) {
    if (game.xp >= xpForLevel(game.level + 1)) {
      game.level++;
    } else break;
  }
}

// --- Fame (based on followers) ---
export function updateFame(){
  const f = followersTotal();
  if (f >= 1000000) game.fame = 5;      // Leggenda
  else if (f >= 100000) game.fame = 4;   // Star
  else if (f >= 10000) game.fame = 3;    // Famoso
  else if (f >= 1000) game.fame = 2;     // Ti riconoscono
  else if (f >= 100) game.fame = 1;      // Qualcuno ti guarda
  else game.fame = 0;                    // Sconosciuto
}

// --- Missions ---
// Helper functions
function abilitiesAtLevel(g, threshold) {
  return Object.values(g.abilities || {}).filter(v => v >= threshold).length;
}
function totalAbilityPoints(g) {
  return Object.values(g.abilities || {}).reduce((a, b) => a + b, 0);
}
function numAbilities(g) {
  return Object.keys(g.abilities || {}).length;
}

// === 1000 MISSIONS — BALANCED FOR LV.999 CAP ===
export const MISSION_CATEGORIES = {
  "📅 Giorni":[],  "👥 Follower":[],  "💰 Soldi":[],  "📱 Canali & Social":[],
  "🏪 Attività & Business":[],  "🧠 Punti Abilità":[],  "🏆 Maestrie":[],
  "📊 Multi-Abilità":[],  "🏫 Scuola":[],  "🚔 Crimine & Legge":[],
  "🌍 Vita & Esperienze":[],  "🏦 Banca & Finanza":[],  "⭐ Livelli":[],
  "💪 Sfide Speciali":[],  "🏖️ Vacanze & Viaggi":[],  "🐾 Animali & Veicoli":[],
  "🤝 Relazioni & NPC":[],  "🎓 Crescita Personale":[],
};
const MISSION_POOL = [];
function M(cat, text, check, xp) {
  const m = { text, check, xpReward: xp, category: cat };
  MISSION_POOL.push(m);
  if (MISSION_CATEGORIES[cat]) MISSION_CATEGORIES[cat].push(m);
}

// ===== GIORNI (35) — high XP for endurance =====
[3,5,7,10,14,20,25,30,40,50,60,75,100,125,150,200,250,300,365,400,450,500,550,600,650,700,750,800,850,900,950,1000,1100,1200,1500].forEach((d,i) =>
  M("📅 Giorni","Sopravvivi "+d+" giorni",g=>g.day>=d, Math.round(8+d*1.5+i*i*0.8)));

// ===== FOLLOWER (30) =====
[10,25,50,100,200,500,750,1000,2000,3000,5000,7500,10000,15000,25000,40000,50000,75000,100000,150000,250000,500000,750000,1000000,2000000,3000000,5000000,7500000,10000000,50000000].forEach((f,i) =>
  M("👥 Follower","Raggiungi "+f.toLocaleString("it-IT")+" follower",g=>followersTotal()>=f, Math.round(5+Math.sqrt(f)*0.3+i*8)));

// ===== SOLDI (30) =====
[10,25,50,100,200,500,750,1000,2000,5000,7500,10000,20000,50000,75000,100000,200000,500000,750000,1000000,2000000,5000000,7500000,10000000,25000000,50000000,100000000,250000000,500000000,1000000000].forEach((s,i) =>
  M("💰 Soldi","Possiedi €"+s.toLocaleString("it-IT"),g=>g.money>=s, Math.round(5+Math.sqrt(s)*0.15+i*6)));

// ===== CANALI & SOCIAL (35) =====
[1,2,3,4,5,6,7].forEach(n => M("📱 Canali & Social","Apri "+n+" canal"+(n===1?"e":"i"),g=>Object.keys(g.socialProfiles||{}).length>=n, 15+n*12));
[1,3,5,10,15,25,40,50,75,100,150,200,300,400,500,750,1000,1500,2000].forEach((p,i) =>
  M("📱 Canali & Social","Pubblica "+p+" contenut"+(p===1?"o":"i"),g=>(g._missionFlags?.posts||0)>=p, 8+p*0.8+i*5));
M("📱 Canali & Social","Fai uno sponsor",g=>g._missionFlags?.didSponsor,30);
M("📱 Canali & Social","Video virale",g=>g._missionFlags?.viralVideo,50);
M("📱 Canali & Social","10K su un singolo canale",g=>Object.values(g.social||{}).some(v=>v>=10000),80);
M("📱 Canali & Social","100K su un singolo canale",g=>Object.values(g.social||{}).some(v=>v>=100000),200);
M("📱 Canali & Social","1M su un singolo canale",g=>Object.values(g.social||{}).some(v=>v>=1000000),500);
M("📱 Canali & Social","Perdi follower per scandalo",g=>g._missionFlags?.lostFollowers,20);
M("📱 Canali & Social","Collaborazione con un altro creator",g=>g._missionFlags?.collab,35);
M("📱 Canali & Social","Post con 10K views",g=>g._missionFlags?.post10kViews,40);
M("📱 Canali & Social","Post con 100K views",g=>g._missionFlags?.post100kViews,100);

// ===== ATTIVITÀ & BUSINESS (40) =====
[1,2,3,4,5,6,7,8,9,10,12,15,20].forEach(n => M("🏪 Attività & Business","Possiedi "+n+" attività",g=>(g.businesses||[]).length>=n, 20+n*15));
["Sito web","Newsletter","Locale","Locale grande","Locale enorme","Fabbrica","Società di capitali"].forEach((t,i) =>
  M("🏪 Attività & Business","Apri: "+t,g=>(g.businesses||[]).some(b=>b.type===t), 25+i*25));
[1000,5000,10000,50000,100000,500000,1000000,5000000].forEach((r,i) =>
  M("🏪 Attività & Business","Fatturato €"+r.toLocaleString("it-IT"),g=>(g.businesses||[]).reduce((a,b)=>a+(b.revenue||0),0)>=r, 20+i*20));
M("🏪 Attività & Business","Primo profitto",g=>(g.businesses||[]).some(b=>(b.revenue||0)>(b.expenses||0)),15);
M("🏪 Attività & Business","Vendi un'attività",g=>g._missionFlags?.soldBusiness,25);
M("🏪 Attività & Business","Catena 3+ stesso tipo",g=>{const t=(g.businesses||[]).map(b=>b.type);return t.some(x=>t.filter(y=>y===x).length>=3)},80);
M("🏪 Attività & Business","Impero: 5+ tipi diversi",g=>new Set((g.businesses||[]).map(b=>b.type)).size>=5,120);
M("🏪 Attività & Business","Assumi dipendente",g=>g._missionFlags?.hiredEmployee,20);
M("🏪 Attività & Business","Licenzia dipendente",g=>g._missionFlags?.firedEmployee,10);
M("🏪 Attività & Business","Recensione positiva",g=>g._missionFlags?.goodReview,15);
M("🏪 Attività & Business","Recensione negativa",g=>g._missionFlags?.badReview,8);
M("🏪 Attività & Business","Espandi un'attività",g=>g._missionFlags?.expandedBusiness,30);
M("🏪 Attività & Business","Fallimento di un'attività",g=>g._missionFlags?.businessFailed,15);
M("🏪 Attività & Business","Monopolio locale",g=>(g.businesses||[]).length>=8,150);

// ===== PUNTI ABILITÀ (70) =====
[25,50,75,100,150,200,300,400,500,750,1000,1500,2000,3000,4000,5000,7500,10000,15000,20000,30000,50000,75000].forEach((p,i) =>
  M("🧠 Punti Abilità","Accumula "+p.toLocaleString("it-IT")+" punti totali",g=>totalAbilityPoints(g)>=p, Math.round(8+Math.sqrt(p)*0.5+i*4)));
[5,10,15,20,25,30,40,50,60,70,80,90,100,125,150,175,200,225,250].forEach((t,i) =>
  M("🧠 Punti Abilità","Raggiungi "+t+"P in un'abilità",g=>abilitiesAtLevel(g,t)>=1, 8+t*0.5+i*3));
[3,5,8,10,15,20,25,30,40,50,60,75,100,125,150,175,200,250,300].forEach((n,i) =>
  M("🧠 Punti Abilità","Sblocca "+n+" abilità diverse",g=>numAbilities(g)>=n, 6+n*0.6+i*3));
M("🧠 Punti Abilità","Primo punto abilità",g=>totalAbilityPoints(g)>=1,3);

// ===== MAESTRIE (25) — still high but balanced =====
[1,2,3,4,5,7,10,12,15,20,25,30,40,50,60,75,100,120,150,175,200,225,250,275,300].forEach((n,i) =>
  M("🏆 Maestrie",(n===300?"🏆🏆 MAESTRIA TOTALE: ":"🏆 ")+n+" abilità a 250",g=>abilitiesAtLevel(g,250)>=n, Math.round(50+n*8+i*i*1.2)));

// ===== MULTI-ABILITÀ (45) =====
[25,50,80,100,150,200].forEach(threshold => {
  [3,5,8,10,15,20,25,30].forEach(count => {
    if(threshold>=150&&count>15) return;
    if(threshold>=200&&count>10) return;
    M("📊 Multi-Abilità",count+" abilità sopra "+threshold+"P",g=>abilitiesAtLevel(g,threshold)>=count, Math.round(10+threshold*0.08*count));
  });
});

// ===== SCUOLA (35) =====
const schoolM=[["Vai a scuola","attendedSchool",5],["Settimana di scuola","schoolWeek",12],["Mese di scuola","schoolMonth",30],
["Prendi un 4","got4",5],["Prendi un 5","got5",8],["Prendi un 6","got6",10],["Prendi un 7","got7",15],["Prendi un 8+","goodGrade",20],
["Prendi un 9","got9",30],["Prendi un 10","got10",50],["5 voti sopra il 7","goodGrades5",25],["10 voti sopra il 7","goodGrades10",50],
["20 voti sopra il 7","goodGrades20",100],["3 insufficienze","failedGrades3",10],["Marina la scuola","skippedSchool",12],
["Marina 3 volte","timesSkipped3",20],["Marina 5 volte","timesSkipped5",30],["Marina 10 volte","timesSkipped10",50],
["Irrita un prof","annoyedTeacher",10],["Mandato dal preside","sentToPrincipal",18],["Telefono in classe","phoneInClass",8],
["Qualcosa di memorabile","schoolMemorable",25],["Verifica difficile","hardTest",20],["Fai copiare","helpedCheat",10],
["Vinci gara scolastica","wonSchoolContest",30],["Rappresentante","classRep",35],["Organizza evento","organizedSchoolEvent",25],
["Presentazione in classe","classPresentation",15],["Fai ridere la classe","madeClassLaugh",10],["Scrivi sulla lavagna","wroteOnBoard",6],
["Compiti completi 1 settimana","allHomeworkWeek",20],["Media del 9","avg9",80],["Media del 10","avg10",150],
["Primo nella classe","topOfClass",60],["Bocciato","failed",15]];
schoolM.forEach(([t,f,xp])=>M("🏫 Scuola",t,g=>{if(f.includes("goodGrades"))return(g._missionFlags?.goodGrades||0)>=parseInt(f.replace("goodGrades",""));if(f.includes("timesSkipped"))return(g._missionFlags?.timesSkipped||0)>=parseInt(f.replace("timesSkipped",""));if(f.includes("failedGrades"))return(g._missionFlags?.failedGrades||0)>=parseInt(f.replace("failedGrades",""));return g._missionFlags?.[f]},xp));

// ===== CRIMINE (35) =====
const crimeM=[["Ruba senza farti beccare","stoleSuccessfully",15],["Ruba 3 volte","successfulThefts3",25],["Ruba 5 volte","successfulThefts5",40],
["Ruba 10 volte","successfulThefts10",70],["Rapina negozio","shopRobbery",30],["Rapina banca","bankRobbery",80],
["Spaccia","dealt",20],["Arrestato","arrested",20],["Arrestato 3 volte","timesArrested3",40],["Arrestato 5 volte","timesArrested5",70],
["Scappa dalla polizia","escapedPolice",30],["Scappa 3 volte","timesEscaped3",50],["Scappa 5 volte","timesEscaped5",80],
["Prigione","wentToPrison",20],["Ricercato 1","wanted1",8],["Ricercato 2","wanted2",18],["Ricercato 3","wanted3",35],
["Ricercato 4","wanted4",60],["Ricercato 5","wanted5",100],["Torna pulito da 3+","cleanedRecord",40],
["Corrompi qualcuno","bribed",18],["Vandalismo","vandalism",10],["Rissa","gotInFight",12],["Vinci rissa","wonFight",18],
["Hackera","hacked",30],["Colpo organizzato","organizedHeist",60],["Evadi dalla prigione","escapedPrison",80],
["Ruba lusso","stoleLuxury",25],["Falsifica documento","forgedDocument",20],["Entra posto proibito","trespassed",10],
["Guida senza patente","droveWithoutLicense",8],["Scappa da scuola","escapedSchool",8],["Contrabbando","smuggling",35],
["Truffa online","onlineScam",25],["Ricettazione","fencing",20]];
crimeM.forEach(([t,f,xp])=>{
  if(f.startsWith("wanted"))M("🚔 Crimine & Legge",t,g=>g.wantedLevel>=parseInt(f.replace("wanted","")),xp);
  else if(f.includes("successfulThefts"))M("🚔 Crimine & Legge",t,g=>(g._missionFlags?.successfulThefts||0)>=parseInt(f.replace("successfulThefts","")),xp);
  else if(f.includes("timesArrested"))M("🚔 Crimine & Legge",t,g=>(g._missionFlags?.timesArrested||0)>=parseInt(f.replace("timesArrested","")),xp);
  else if(f.includes("timesEscaped"))M("🚔 Crimine & Legge",t,g=>(g._missionFlags?.timesEscaped||0)>=parseInt(f.replace("timesEscaped","")),xp);
  else M("🚔 Crimine & Legge",t,g=>g._missionFlags?.[f],xp);
});

// ===== VITA & ESPERIENZE (65) =====
const lifeM=[["Ristorante","ateAtRestaurant",5],["Ristorante lusso","luxRestaurant",18],["Caffè","hadCoffee",3],["Cinema","wentCinema",8],
["Concerto","wentConcert",15],["Discoteca","wentClub",10],["Palestra","wentGym",5],["Corri 30min","ran30min",8],["Cucina pasto","cooked",6],
["Leggi libro","readBook",12],["Strumento musicale","learnedInstrument",18],["Tatuaggio","gotTattoo",8],["Tinti capelli","dyedHair",5],
["Compra vestiti","boughtClothes",5],["Compra telefono","boughtPhone",12],["Compra console","boughtConsole",10],["Compra PC","boughtPC",12],
["Donazione","donated",12],["Volontariato","volunteered",15],["Evento sportivo","sportsEvent",8],["Dormi poco","sleptLittle",6],
["Notte bianca","allNighter",12],["Pigiama party","sleepover",10],["Organizza festa","threwParty",18],["Vai a festa","wentToParty",8],
["Fai sorpresa","madeSurprise",10],["Ricevi sorpresa","gotSurprise",6],["Compra regalo","boughtGift",8],["Trova soldi","foundMoney",5],
["Vinci qualcosa","wonSomething",12],["Lavoro part-time","partTimeJob",15],["Babysitting","babysitting",8],["Taglia erba","mowedLawn",5],
["Vendi per strada","streetSelling",10],["Primo euro","firstEuro",3],["Supera paura","overcameFear",15],["Prima volta","firstTime",6],
["Primo investimento","firstInvestment",12],["Declina offerta immorale","declinedImmoral",10],["Aiuta sconosciuto","helpedStranger",8],
["Scarpe marca","boughtBrandShoes",8],["Shopping completo","shoppingSpree",15],["Parco divertimenti","wentAmusementPark",10],
["Bowling","wentBowling",6],["Escape room","didEscapeRoom",10],["Stadio","wentStadium",10],["Passeggiata notturna","nightWalk",5],
["Guarda alba","watchedSunrise",6],["Picnic","hadPicnic",5],["Pesca","wentFishing",8],["Karaoke","wentKaraoke",8],
["Spa/terme","wentSpa",12],["Mercatino vintage","wentFleaMarket",6],["Mostra d'arte","wentArtShow",10],
["Street food festival","streetFoodFest",8],["Partita calcetto","playedFootball",6],["Yoga","didYoga",8],
["Medita","meditated",8],["Fai un vlog","madeVlog",10],["Notte in tenda","campedOut",12],["Gara di cucina","cookingContest",15],
["Maratona film","movieMarathon",8],["Giornata senza telefono","phoneFreeDay",15],["Fai beneficenza","didCharity",12],
["Adotta a distanza","adoptedDistance",18],["Vinci talent show","wonTalentShow",30]];
lifeM.forEach(([t,f,xp])=>M("🌍 Vita & Esperienze",t,g=>g._missionFlags?.[f],xp));

// ===== VACANZE (30) =====
M("🏖️ Vacanze & Viaggi","Prima vacanza",g=>g._missionFlags?.vacation,20);
[3,5,7,10,15,20].forEach(n=>M("🏖️ Vacanze & Viaggi",n+" vacanze",g=>(g._missionFlags?.vacationCount||0)>=n,n*5));
[3,5,10,15,20,25].forEach(n=>M("🏖️ Vacanze & Viaggi","Visita "+n+" paesi",g=>(g._missionFlags?.countriesVisited||0)>=n,n*6));
const vacM=[["Vacanza lusso","luxVacation",25],["Vacanza low-budget","budgetVacation",10],["Completa visite","vacationComplete",40],
["Vacanza 4 settimane","longVacation",35],["Monumento","visitedMonument",8],["Museo","visitedMuseum",8],
["Cibo locale","ateLocalFood",6],["Escursione","wentHiking",10],["Spiaggia","wentBeach",5],["Sport acquatici","waterSports",12],
["Amicizia vacanza","vacationFriend",10],["Weekend fuori","weekendTrip",10],["Foto panoramica","panoramicPhoto",5],
["Cibo esotico","exoticFood",6],["Perdi volo","missedTransport",8],["Immersione","diving",12],["Tempio/chiesa","visitedTemple",8]];
vacM.forEach(([t,f,xp])=>M("🏖️ Vacanze & Viaggi",t,g=>g._missionFlags?.[f],xp));

// ===== ANIMALI & VEICOLI (20) =====
const avM=[["Animale domestico","gotPet",15],["Cane","gotDog",15],["Gatto","gotCat",15],["Animale esotico","gotExoticPet",25],
["Porta a spasso cane","walkedDog",5],["Patente","driversLicense",25],["Motorino","boughtScooter",18],["Auto","boughtCar",30],
["Auto lusso","boughtLuxCar",60],["Bicicletta","boughtBike",8],["Incidente","hadAccident",8],["Multa","gotFine",6],
["Gara","raced",15],["Treno","tookTrain",5],["Aereo","tookPlane",12],["Barca","tookBoat",10],
["Camper","boughtCamper",20],["Moto grossa","boughtBigBike",25],["Elicottero","tookHelicopter",30],["Jet privato","tookPrivateJet",80]];
avM.forEach(([t,f,xp])=>M("🐾 Animali & Veicoli",t,g=>g._missionFlags?.[f],xp));

// ===== BANCA (20) =====
const bankM=[["Primo prestito","loan",12],["Restituisci prestito","loanRepaid",20],["Prestito scaduto","loanOverdue",8],
["Investi in borsa","investedStocks",15],["Profitto borsa","stockProfit",25],["Perdi borsa","stockLoss",8],
["Risparmia €1K 10gg","saved1000",20],["Bancarotta","bankrupt",10],["Recupera bancarotta","recoveredBankruptcy",40],
["Paga tasse","paidTaxes",8],["Evadi tasse","taxEvasion",12],["Scommessa","gambled",6],["Vinci scommessa","wonBet",15],
["Perdi scommessa","lostBet",5],["3 prestiti","totalLoans3",25],["Milionario in banca","millionInBank",80],
["Investimento immobiliare","realEstateInvest",35],["Crypto","boughtCrypto",20],["NFT","boughtNFT",15],["Trading","dayTrading",25]];
bankM.forEach(([t,f,xp])=>{
  if(f==="totalLoans3")M("🏦 Banca & Finanza",t,g=>(g._missionFlags?.totalLoans||0)>=3,xp);
  else if(f==="millionInBank")M("🏦 Banca & Finanza",t,g=>g.money>=1000000,xp);
  else M("🏦 Banca & Finanza",t,g=>g._missionFlags?.[f],xp);
});

// ===== RELAZIONI (40) =====
[1,3,5,8,10,12,15,20].forEach(n=>M("🤝 Relazioni & NPC",n+" amicizie NPC",g=>Object.values(g.npcTrust||{}).filter(v=>v>=70).length>=n,8+n*5));
const relM=[["Nemico","madeEnemy",8],["Cotta","hadCrush",5],["Dichiarati","confessedFeelings",12],["Relazione","inRelationship",18],
["Rifiutato","gotRejected",6],["Rottura","brokeUp",8],["Tradisci","cheated",6],["Tradito","gotCheatedOn",8],
["Fai pace","madeUp",10],["Litiga amico","fightWithFriend",6],["Aiuta compiti","helpedHomework",6],["Regalo NPC","receivedGift",5],
["Persuadi","persuadedNPC",10],["Menti ok","liedSuccessfully",8],["Scoperto bugia","caughtLying",5],["Popolare","popular",25],
["Impopolare","unpopular",8],["Complimento","gaveCompliment",3],["Ricevi complimento","receivedCompliment",3],
["Pomeriggio amico","hungOutFriend",6],["Aiuta difficoltà","helpedInNeed",8],["Patto","madePact",8],["Segreto NPC","discoveredSecret",10],
["Condividi segreto","sharedSecret",6],["Fai ridere","madeSomeoneLaugh",5],["Fai piangere","madeSomeoneCry",5],
["Riconcilia tradimento","reconciledBetrayal",15],["Migliore amico","bestFriendFormed",20],["Primo bacio","firstKiss",15],
["Anniversario","anniversary",20],["Rivale sconfitto","defeatedRival",25],["Gruppo amici","friendGroup",18]];
relM.forEach(([t,f,xp])=>M("🤝 Relazioni & NPC",t,g=>g._missionFlags?.[f],xp));

// ===== LIVELLI (25) =====
[2,3,5,7,10,15,20,25,30,40,50,75,100,125,150,200,250,300,400,500,600,700,800,900,999].forEach((l,i)=>
  M("⭐ Livelli","Livello "+l,g=>g.level>=l, Math.round(5+l*0.3+i*3)));

// ===== SFIDE SPECIALI (45) =====
[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000].forEach(n=>
  M("💪 Sfide Speciali","Completa "+n+" missioni",g=>(g.completedMissions||[]).length>=n, Math.round(n*0.15+10)));
const spM=[["Salute 100% 7gg","perfectHealth7",20],["Digiuno 24h","fasted24h",10],["Sopravvivi fame 0","survived0hunger",15],
["Sopravvivi sete 0","survived0thirst",15],["Salute sotto 10","survivedCritical",20],["Muori e ricomincia","diedOnce",8],
["Spendi €10K 1gg","spent10kDay",30],["100 follower 1gg","gained100fDay",20],["1000 follower 1gg","gained1000fDay",50],
["5 azioni 1gg","busy5actions",10],["10 azioni 1gg","busy10actions",25],["Reputazione 100%","rep100",40],
["Fiducia genitori 100%","trust100",30],["Reputazione 0","rep0",10],["Fiducia 0","trust0",10],
["NPC fiducia 100","npcMax",20],["NPC fiducia 0","npcMin",8],["€0 esatti","zeroMoney",5],
["Debiti + attività","debtsAndBiz",15],["50 turni 1gg","played50turns",20],["Big spender","bigSpender",50],
["Fama Star","fameStar",60],["Fama Leggenda","famaLeggenda",120],["Possiedi tutto","hasEverything",80],
["Primo giorno perfetto","perfectDay",25],["Settimana perfetta","perfectWeek",60],["Mese senza crimini","cleanMonth",30],
["100 giorni senza morte","survived100",50],["Nessun debito mai","neverDebt",25]];
spM.forEach(([t,f,xp])=>{
  if(f==="rep100")M("💪 Sfide Speciali",t,g=>g.reputation>=100,xp);
  else if(f==="trust100")M("💪 Sfide Speciali",t,g=>g.parentsTrust>=100,xp);
  else if(f==="rep0")M("💪 Sfide Speciali",t,g=>g.reputation<=0,xp);
  else if(f==="trust0")M("💪 Sfide Speciali",t,g=>g.parentsTrust<=0,xp);
  else if(f==="npcMax")M("💪 Sfide Speciali",t,g=>Object.values(g.npcTrust||{}).some(v=>v>=100),xp);
  else if(f==="npcMin")M("💪 Sfide Speciali",t,g=>Object.values(g.npcTrust||{}).some(v=>v<=0),xp);
  else if(f==="zeroMoney")M("💪 Sfide Speciali",t,g=>g.money===0&&g.moneyActive,xp);
  else if(f==="debtsAndBiz")M("💪 Sfide Speciali",t,g=>(g.loans||[]).length>0&&(g.businesses||[]).length>0,xp);
  else if(f==="fameStar")M("💪 Sfide Speciali",t,g=>g.fame>=4,xp);
  else if(f==="famaLeggenda")M("💪 Sfide Speciali",t,g=>g.fame>=5,xp);
  else if(f==="survived100")M("💪 Sfide Speciali",t,g=>g.day>=100&&g.alive,xp);
  else M("💪 Sfide Speciali",t,g=>g._missionFlags?.[f],xp);
});
M("💪 Sfide Speciali","🌟 COMPLETISTA: 1000 missioni",g=>(g.completedMissions||[]).length>=990,500);

// ===== CRESCITA PERSONALE (55) — NEW CATEGORY =====
const growthM=[["Primo amico","firstFriend",5],["Primo lavoro","firstJob",10],["Prima casa","firstHouse",20],
["Prima auto","firstCar",15],["Primo milione","firstMillion",60],["Primo canale","firstChannel",8],
["Prima verifica passata","firstTestPassed",6],["Prima relazione","firstRelationship",15],["Primo viaggio","firstTravel",12],
["Primo business","firstBusiness",15],["Impara a cucinare","learnedCooking",8],["Impara a guidare","learnedDriving",12],
["Impara lingua straniera","learnedLanguage",20],["Impara a programmare","learnedCoding",18],["Impara arte marziale","learnedMartialArt",15],
["Diploma","graduated",50],["Borsa di studio","scholarship",40],["Stage lavorativo","internship",20],
["Primo stipendio","firstSalary",12],["Promozione","gotPromotion",25],["Mentore trovato","foundMentor",15],
["Diventa mentore","becameMentor",30],["Scrivi un libro","wroteBook",35],["Vinci premio","wonPrize",30],
["Intervista TV","tvInterview",25],["Articolo su giornale","newspaperArticle",20],["Podcast","startedPodcast",15],
["TED talk","tedTalk",50],["Record personale","personalRecord",12],["Supera limite","brokeLimit",15],
["Obiettivo annuale","yearlyGoal",25],["Trasformazione fisica","physicalTransformation",20],["Leggi 10 libri","read10books",25],
["Leggi 50 libri","read50books",60],["Impara 5 abilità a 50+","learned5skills",30],["Maestro di 1 abilità","mastered1",50],
["Poliglotta 3 lingue","polyglot3",45],["100 giorni palestra","gym100days",40],["Corri maratona","ranMarathon",30],
["Fai 1000 azioni","did1000actions",40],["Esplora tutta la mappa","exploredAll",60],["Completa registro perfetto","perfectRegister",50],
["Zero assenze 30gg","zeroAbsences30",25],["Migliore della classe","bestInClass",35],["Vinci competizione","wonCompetition",30],
["Crea brand personale","createdBrand",25],["Influencer (50K+)","becameInfluencer",40],["Imprenditore seriale 5+","serialEntrepreneur",50],
["Filantropo (dona €10K+)","philanthropist",35],["Colleziona 100 missioni","collected100",25],
["Sopravvivi 1 anno","survived365",80],["Legenda vivente","livingLegend",150],["Vita perfetta score 90+","perfectLife",200],
["Il Completista: tutto fatto","theCompletist",300]];
growthM.forEach(([t,f,xp])=>{
  if(f==="survived365")M("🎓 Crescita Personale",t,g=>g.day>=365,xp);
  else if(f==="learned5skills")M("🎓 Crescita Personale",t,g=>abilitiesAtLevel(g,50)>=5,xp);
  else if(f==="mastered1")M("🎓 Crescita Personale",t,g=>abilitiesAtLevel(g,250)>=1,xp);
  else if(f==="becameInfluencer")M("🎓 Crescita Personale",t,g=>followersTotal()>=50000,xp);
  else if(f==="serialEntrepreneur")M("🎓 Crescita Personale",t,g=>(g.businesses||[]).length>=5,xp);
  else if(f==="perfectLife")M("🎓 Crescita Personale",t,g=>g.lifeScore>=90,xp);
  else if(f==="collected100")M("🎓 Crescita Personale",t,g=>(g.completedMissions||[]).length>=100,xp);
  else M("🎓 Crescita Personale",t,g=>g._missionFlags?.[f],xp);
});

// === EXTRA MISSIONS TO REACH 1000 ===

// MORE FOLLOWER MILESTONES (10)
[150,300,400,600,800,1500,4000,6000,8000,12000].forEach((f,i) =>
  M("👥 Follower","Raggiungi "+f.toLocaleString("it-IT")+" follower",g=>followersTotal()>=f, 8+Math.sqrt(f)*0.25+i*5));

// MORE MONEY (10)
[300,700,1500,3000,7000,15000,30000,70000,150000,300000].forEach((s,i) =>
  M("💰 Soldi","Possiedi €"+s.toLocaleString("it-IT"),g=>g.money>=s, 6+Math.sqrt(s)*0.12+i*5));

// MORE DAYS (10)
[15,35,45,55,65,80,90,110,130,175].forEach((d,i) =>
  M("📅 Giorni","Sopravvivi "+d+" giorni",g=>g.day>=d, 10+d*1.2+i*3));

// MORE ABILITY THRESHOLDS (20)
[2,3,4,6,7,8,12,14,16,18].forEach((t,i) =>
  M("🧠 Punti Abilità",t+"P in un'abilità",g=>abilitiesAtLevel(g,t)>=1, 3+t*0.4+i*2));
[35,45,55,65,75,85,95,105,115,135].forEach((t,i) =>
  M("🧠 Punti Abilità","Raggiungi "+t+"P singola",g=>abilitiesAtLevel(g,t)>=1, 10+t*0.5+i*3));

// MORE MULTI-ABILITY (15)
[10,20,30,40,50,60,80,100,120,150,180,200,220,240,250].forEach((t,i) => {
  const c = Math.min(3 + i, 20);
  M("📊 Multi-Abilità",c+" abilità sopra "+t+"P",g=>abilitiesAtLevel(g,t)>=c, Math.round(8+t*0.06*c));
});

// MORE BUSINESS (15)
[25,30,35,40,50].forEach(n => M("🏪 Attività & Business",n+" attività!",g=>(g.businesses||[]).length>=n, 30+n*8));
[10000000,25000000,50000000,100000000,500000000].forEach((r,i) =>
  M("🏪 Attività & Business","Fatturato €"+r.toLocaleString("it-IT"),g=>(g.businesses||[]).reduce((a,b)=>a+(b.revenue||0),0)>=r, 50+i*30));
["Ristorante","Hotel","Agenzia","Startup tech","Franchise"].forEach((t,i) =>
  M("🏪 Attività & Business","Apri: "+t,g=>(g.businesses||[]).some(b=>b.type===t), 25+i*10));

// MORE SOCIAL (15)
[2500,5000,20000,30000,50000,80000,125000,200000,350000,600000,800000,1500000,3500000,8000000,25000000].forEach((f,i) =>
  M("📱 Canali & Social",f.toLocaleString("it-IT")+" follower totali",g=>followersTotal()>=f, 10+Math.sqrt(f)*0.2+i*6));

// MORE LEVELS (15)
[4,6,8,12,18,22,28,35,45,55,65,80,90,110,130].forEach((l,i)=>
  M("⭐ Livelli","Livello "+l,g=>g.level>=l, 4+l*0.3+i*2));

// MORE MAESTRIE (10)
[6,8,9,11,13,16,18,22,27,35].forEach((n,i) =>
  M("🏆 Maestrie","🏆 "+n+" abilità a 250",g=>abilitiesAtLevel(g,250)>=n, 40+n*7+i*8));

// MORE CRIME (15)
["Truffa assicurativa","Riciclaggio","Corruzione poliziotto","Furto d'arte","Rapimento",
"Estorsione","Spionaggio industriale","Furto identità","Cybercrime","Furto auto",
"Incendio doloso","Evasione fiscale grande","Traffico internazionale","Boss mafia","Latitante"].forEach((t,i) =>
  M("🚔 Crimine & Legge",t,g=>g._missionFlags?.[t.toLowerCase().replace(/ /g,"_").replace(/'/g,"")], 20+i*8));

// MORE LIFE (30)
["Fai bungee jumping","Paracadutismo","Surf","Arrampicata","Sci","Snowboard","Pattinaggio",
"Vela","Equitazione","Tiro con l'arco","Boxe","Scherma","Golf","Tennis",
"Dipingi un quadro","Scrivi poesia","Fai ceramica","Cucito","Giardinaggio",
"Birdwatching","Fotografia notturna","Aurora boreale vista","Nuota con delfini",
"Safari","Vulcano visitato","Immersione relitto","Lancio spaziale visto",
"Festival musicale 3 giorni","Capodanno speciale","Compleanno festa grande"].forEach((t,i) =>
  M("🌍 Vita & Esperienze",t,g=>g._missionFlags?.[t.toLowerCase().replace(/ /g,"_").replace(/'/g,"")], 8+i*2));

// MORE VACANZE (15)
["Vacanza romantica","Viaggio zaino in spalla","Crociera","Safari africano","Tour capitali europee",
"Giappone autentico","Road trip USA","Australia outback","Isola deserta","Giro del mondo",
"Vacanza avventura","Viaggio spirituale","Vacanza gastronomica","Vacanza sportiva","Capodanno all'estero"].forEach((t,i) =>
  M("🏖️ Vacanze & Viaggi",t,g=>g._missionFlags?.[t.toLowerCase().replace(/ /g,"_").replace(/'/g,"")], 12+i*4));

// MORE RELAZIONI (20)
["Gruppo studio","Band musicale","Squadra sportiva","Migliore amico per sempre","Doppio appuntamento",
"San Valentino speciale","Amicizia a distanza","Riconciliazione ex","Nuovo gruppo amici","Festa a sorpresa per amico",
"Difendi un amico","Segreto condiviso","Patto di sangue","Vacanza con amici","Progetto insieme",
"Compleanno amico","Aiuta amico in crisi","Amicizia con prof","Amicizia con adulto","Network professionale"].forEach((t,i) =>
  M("🤝 Relazioni & NPC",t,g=>g._missionFlags?.[t.toLowerCase().replace(/ /g,"_").replace(/'/g,"")], 8+i*3));

// MORE SCUOLA (15)
["Vinci olimpiadi matematica","Progetto scientifico","Recita scolastica","Gita scolastica",
"Migliore in educazione fisica","Primo in arte","Record corsa","Campione di istituto",
"Giornalino scolastico","Radio scolastica","Tutor per compagni","Erasmus",
"Competizione debate","Hackathon scolastico","Menzione d'onore"].forEach((t,i) =>
  M("🏫 Scuola",t,g=>g._missionFlags?.[t.toLowerCase().replace(/ /g,"_").replace(/'/g,"")], 15+i*5));

// MORE SFIDE (20)
["Speedrun: LV10 in 5 giorni","Speedrun: €10K in 10 giorni","Pacifista: 30gg zero crimini",
"Social king: 5 canali attivi","Imprenditore: 3 attività profittevoli","Studente modello: media 9",
"Criminale: ricercato 5 e sopravvivi","Sopravvivenza: fame e sete sotto 10 per 3gg",
"Marathon gamer: 100 turni","Collezionista: 50 abilità diverse","Re dei social: 1M follower",
"Magnate: €10M patrimonio","Leggenda: LV500+","Maestro: 10 maestrie","Globetrotter: 20 paesi",
"Amato da tutti: 15 amicizie","Odiato: 10 nemici","Phoenix: muori 3 volte e torna","Record: LV100 in 50gg",
"Perfezionista: 100 missioni in 30gg"].forEach((t,i) =>
  M("💪 Sfide Speciali",t,g=>g._missionFlags?.[t.toLowerCase().replace(/[: ]/g,"_").replace(/'/g,"")], 30+i*10));

// MORE CRESCITA (20)
["Trova passione","Cambia look completamente","Scrivi diario personale","Fai meditazione 7gg",
"Corri 5km","Corri 10km","Impara cucinare piatto difficile","Fai volontariato regolare",
"Mentoring per 30gg","Leggi 3 libri in un mese","Impara calligrafia","Fai un corso online",
"Ottieni certificazione","Parla in pubblico","Organizza evento benefico","Crea associazione",
"Brevetta invenzione","Vinci borsa studio prestigiosa","Discorso di laurea","Cambia il mondo"].forEach((t,i) =>
  M("🎓 Crescita Personale",t,g=>g._missionFlags?.[t.toLowerCase().replace(/ /g,"_").replace(/'/g,"")], 10+i*5));

// === FINAL 80 MISSIONS TO REACH 1000 ===

// MORE EXTREME SURVIVAL (10) — high XP endurance rewards
[1750,2000,2500,3000,3500,4000,4500,5000,7500,10000].forEach((d,i) =>
  M("📅 Giorni","Sopravvivi "+d+" giorni",g=>g.day>=d, Math.round(200+d*2+i*i*5)));

// WEALTH TYCOON (8)
M("💰 Soldi","Primo stipendio",g=>g._missionFlags?.firstSalary,8);
M("💰 Soldi","Guadagna €1K in 1 giorno",g=>g._missionFlags?.earned1kDay,20);
M("💰 Soldi","Guadagna €10K in 1 giorno",g=>g._missionFlags?.earned10kDay,40);
M("💰 Soldi","Guadagna €100K in 1 giorno",g=>g._missionFlags?.earned100kDay,80);
M("💰 Soldi","Spendi €1M totale",g=>g._missionFlags?.spent1mTotal,50);
M("💰 Soldi","Da 0 a €100K",g=>g._missionFlags?.ragsto100k,60);
M("💰 Soldi","Da 0 a €1M",g=>g._missionFlags?.ragsto1m,100);
M("💰 Soldi","Mai sotto €0",g=>g._missionFlags?.neverBroke,40);

// COMBO ACHIEVEMENTS (15) — require multiple systems
M("💪 Sfide Speciali","Triple threat: business+social+scuola",g=>(g.businesses||[]).length>0&&followersTotal()>1000&&(g._missionFlags?.goodGrade),80);
M("💪 Sfide Speciali","Equilibrista: rep+trust entrambi >80",g=>g.reputation>=80&&g.parentsTrust>=80,50);
M("💪 Sfide Speciali","Dark side: rep<20 e ricercato 3+",g=>g.reputation<=20&&g.wantedLevel>=3,40);
M("💪 Sfide Speciali","Social mogul: 3 canali con 1K+ ciascuno",g=>{let c=0;for(const v of Object.values(g.social||{}))if(v>=1000)c++;return c>=3},60);
M("💪 Sfide Speciali","Studente-lavoratore: scuola+business",g=>(g.businesses||[]).length>0&&(g._missionFlags?.attendedSchool),30);
M("💪 Sfide Speciali","Animal lover: animale+casa+€5K+",g=>g.pet&&g.house&&g.money>=5000,35);
M("💪 Sfide Speciali","Road warrior: veicolo+patente+vacanza",g=>g.vehicle&&g._missionFlags?.driversLicense&&g._missionFlags?.vacation,40);
M("💪 Sfide Speciali","Fitness freak: palestra+corsa+sport",g=>g.gym&&g._missionFlags?.ran30min&&g._missionFlags?.sportsEvent,25);
M("💪 Sfide Speciali","Nerd supremo: 10 abilità a 50+",g=>abilitiesAtLevel(g,50)>=10,50);
M("💪 Sfide Speciali","Crime boss: 5 crimini+business+€50K",g=>(g._missionFlags?.successfulThefts||0)>=3&&(g.businesses||[]).length>0&&g.money>=50000,70);
M("💪 Sfide Speciali","Gentleman: 10 amici+partner+casa+auto",g=>Object.values(g.npcTrust||{}).filter(v=>v>=70).length>=10&&g.partner&&g.house&&g.vehicle,80);
M("💪 Sfide Speciali","Leggenda locale: fama 4+rep 90+",g=>g.fame>=4&&g.reputation>=90,100);
M("💪 Sfide Speciali","Milionario self-made: da 0 a €1M senza prestiti",g=>g.money>=1000000&&(g.loans||[]).length===0,120);
M("💪 Sfide Speciali","Sopravvissuto: muori 5 volte",g=>(g.pastLives||[]).length>=5,50);
M("💪 Sfide Speciali","Vita perfetta: score 95+",g=>g.lifeScore>=95,200);

// MORE MAESTRIE EXTREME (5)
[350,400,450,500,600].forEach((n,i) =>
  M("🏆 Maestrie","🏆🏆 ULTRA: "+n+" abilità a 250",g=>abilitiesAtLevel(g,250)>=n, 300+n*5+i*100));

// HIDDEN/FUNNY ACHIEVEMENTS (15)
M("💪 Sfide Speciali","Gioca a mezzanotte",g=>g._missionFlags?.playedMidnight,8);
M("💪 Sfide Speciali","Primo messaggio del gioco",g=>game.day>=1,2);
M("💪 Sfide Speciali","Scrivi un messaggio lungo (100+ car)",g=>g._missionFlags?.longMessage,5);
M("💪 Sfide Speciali","Fai arrabbiare Jax",g=>g._missionFlags?.annoyedJax,10);
M("💪 Sfide Speciali","Chiedi a Jax chi è",g=>g._missionFlags?.askedWhoJax,5);
M("💪 Sfide Speciali","Prova a rompere il gioco",g=>g._missionFlags?.triedBreaking,8);
M("💪 Sfide Speciali","Messaggio con solo emoji",g=>g._missionFlags?.emojiOnly,5);
M("🌍 Vita & Esperienze","Mangia 3 volte in un giorno",g=>g._missionFlags?.ate3times,8);
M("🌍 Vita & Esperienze","Dormi 12+ ore",g=>g._missionFlags?.slept12h,6);
M("🌍 Vita & Esperienze","Vai al bagno (sì, conta)",g=>g._missionFlags?.bathroom,3);
M("🌍 Vita & Esperienze","Parla da solo",g=>g._missionFlags?.talkedToSelf,5);
M("🌍 Vita & Esperienze","Canta sotto la doccia",g=>g._missionFlags?.sangShower,5);
M("🌍 Vita & Esperienze","Perdi le chiavi",g=>g._missionFlags?.lostKeys,5);
M("🌍 Vita & Esperienze","Trova quadrifoglio",g=>g._missionFlags?.fourLeafClover,8);
M("🌍 Vita & Esperienze","Fai amicizia con un animale randagio",g=>g._missionFlags?.befriendedStray,10);

// FOLLOWER MILESTONES EXTREME (5)
[15000000,20000000,30000000,75000000,100000000].forEach((f,i) =>
  M("👥 Follower",f.toLocaleString("it-IT")+" follower",g=>followersTotal()>=f, 100+i*50));

// ABILITY POINT EXTREMES (5)
[100000,150000,200000,300000,500000].forEach((p,i) =>
  M("🧠 Punti Abilità",p.toLocaleString("it-IT")+" punti totali",g=>totalAbilityPoints(g)>=p, 60+i*30));

// FINAL 15 — LEGENDARY MISSIONS
M("💪 Sfide Speciali","🌟 999 missioni completate",g=>(g.completedMissions||[]).length>=999,1000);
M("💪 Sfide Speciali","Gioca 1000 turni totali",g=>g._missionFlags?.totalTurns>=1000,100);
M("💪 Sfide Speciali","Accumula €1 miliardo",g=>g.money>=1000000000,300);
M("📅 Giorni","Un anno intero (365gg)",g=>g.day>=365,150);
M("📅 Giorni","Due anni (730gg)",g=>g.day>=730,250);
M("📅 Giorni","Tre anni (1095gg)",g=>g.day>=1095,400);
M("👥 Follower","Fenomeno: 50M follower",g=>followersTotal()>=50000000,200);
M("🏪 Attività & Business","100 attività!",g=>(g.businesses||[]).length>=100,300);
M("🤝 Relazioni & NPC","Amato da tutti: 20 amici",g=>Object.values(g.npcTrust||{}).filter(v=>v>=70).length>=20,100);
M("🏆 Maestrie","GRANDMASTER: 100 maestrie",g=>abilitiesAtLevel(g,250)>=100,500);
M("🎓 Crescita Personale","Vita completa: casa+auto+partner+lavoro+fama",g=>g.house&&g.vehicle&&g.partner&&(g.businesses||[]).length>0&&g.fame>=3,150);
M("🏖️ Vacanze & Viaggi","Tutti 25 paesi visitati",g=>(g._missionFlags?.countriesVisited||0)>=25,200);
M("📱 Canali & Social","7 canali aperti (tutti!)",g=>Object.keys(g.socialProfiles||{}).length>=7,100);
M("🏫 Scuola","Studente perfetto: 0 note e media 9+",g=>g._missionFlags?.perfectStudent,150);
M("🚔 Crimine & Legge","Criminale perfetto: 20 furti 0 arresti",g=>(g._missionFlags?.successfulThefts||0)>=20&&!(g._missionFlags?.arrested),200);

export function generateMissions(){
  if (!game.missions) game.missions = [];
  if (!game.completedMissions) game.completedMissions = [];
  // Add missions from pool that aren't already active or completed
  const activeIds = new Set(game.missions.map(m => m.text));
  const completedIds = new Set(game.completedMissions.map(m => m.text));
  for (const mp of MISSION_POOL){
    if (!activeIds.has(mp.text) && !completedIds.has(mp.text)){
      game.missions.push({ text: mp.text, xpReward: mp.xpReward, completed: false });
    }
  }
}

// Build index for fast lookup
const _missionIndex = new Map();
for (const mp of MISSION_POOL) _missionIndex.set(mp.text, mp);

export function checkMissions(){
  // Always ensure all missions are loaded first
  generateMissions();
  if (!game.missions || game.missions.length === 0) return [];
  if (!game._missionFlags) game._missionFlags = {};
  if (!game.completedMissions) game.completedMissions = [];

  const newlyCompleted = [];
  game.missions = game.missions.filter(m => {
    const poolEntry = _missionIndex.get(m.text);
    if (poolEntry) {
      try {
        if (poolEntry.check(game)){
          m.completed = true;
          game.completedMissions.push(m);
          newlyCompleted.push(m);
          return false;
        }
      } catch(e) {
        // If check function errors, skip silently
      }
    }
    return true;
  });
  return newlyCompleted;
}

export function topAbility(){
  const entries = Object.entries(game.abilities).sort((a,b)=>b[1]-a[1]);
  return entries[0] || null;
}

export function abilityAdd(name, delta){
  if (!name) return;
  const cur = Number(game.abilities[name] || 0);
  const d = Number(delta || 0);
  if (!Number.isFinite(d)) return;
  // Arrotonda a 2 decimali per evitare errori floating point
  const next = Math.max(0, Math.min(250, Math.round((cur + d) * 100) / 100));
  game.abilities[name] = next;
}
