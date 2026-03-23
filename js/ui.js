import {
  game, WEEK, CHANNELS, VACATION_COUNTRIES, ensureClassmates,
  HOUSES, RESTAURANTS, PETS, VEHICLES, GYM_TYPES, TECH_SHOP, CASINO_GAMES, FUN_ACTIVITIES,
  topAbility, followersTotal, abilityAdd, resetGameState, hhmmToMinutes,
  recalcXP, updateFame, checkMissions, generateMissions, xpForLevel, MISSION_CATEGORIES
} from "./game.js";
import { buildSystemPrompt } from "./prompt.js";

// Normalize channel names to canonical form (TikTok, Instagram, etc.)
const _channelMap = {};
CHANNELS.forEach(c => _channelMap[c.toLowerCase()] = c);
function normalizeChannel(name) {
  if (!name) return name;
  return _channelMap[name.toLowerCase()] || name;
}

let lastOptions = []; // 5 opzioni
let _lastMoneyDelta = null; // track last money delta to prevent duplication
let _lastAbilitiesDelta = null; // track last abilities string to prevent duplication
let _lastSocialDelta = null; // track last social string to prevent duplication

const chatEl = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");
const btnReset = document.getElementById("btnReset");

const statsPanel = document.getElementById("statsPanel");

// Pin bar elements (removed — now in stats panel)
const pinMoney = null;
const pinMoneyValue = null;
const pinFollowers = null;
const pinFollowersValue = null;

// Sidebar elements
const sidebar = document.getElementById("sidebar");
const sidebarSlots = document.getElementById("sidebarSlots");
const btnNewLife = document.getElementById("btnNewLife");
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarOpenBtn = document.getElementById("sidebarOpenBtn");

const SLOTS_KEY = "unaltravita_slots_v2";
const MAX_SLOTS = 5;

const history = []; // {role, content} per la vita attiva
let missedStateCount = 0; // consecutive AI responses without [[STATE]]
let _prevStatMoney = null;
let _prevStatFollowers = null;

// ---------- Slot management ----------
function loadSlotsMeta(){
  try {
    const raw = localStorage.getItem(SLOTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { slots: [], activeSlotId: null };
}

function saveSlotsMeta(meta){
  localStorage.setItem(SLOTS_KEY, JSON.stringify(meta));
}

function slotStorageKey(id){
  return "unaltravita_slot_" + id;
}

function generateSlotId(){
  return "s" + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
}

function loadSlotData(slotId){
  try {
    const raw = localStorage.getItem(slotStorageKey(slotId));
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveSlotData(slotId, data){
  localStorage.setItem(slotStorageKey(slotId), JSON.stringify(data));
}

function deleteSlotData(slotId){
  localStorage.removeItem(slotStorageKey(slotId));
}

// ---------- UI helpers ----------
function addDaySeparator(){
  const marker = `Giorno ${game.day}`;
  if (chatEl.querySelector(`[data-day="${marker}"]`)) return;
  const d = document.createElement("div");
  d.className = "day-sep";
  d.dataset.day = marker;
  d.innerHTML = `<b>${marker}</b>`;
  chatEl.appendChild(d);
}

function formatBold(text){
  // Escape HTML first, then convert **text** to <b>text</b>
  const escaped = text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  return escaped.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}

function addMsg(role, content){
  addDaySeparator();

  const msg = document.createElement("div");
  msg.className = "msg " + role;

  const av = document.createElement("div");
  av.className = "avatar " + role;
  av.textContent = role === "user" ? "TU" : "JX";

  const b = document.createElement("div");
  b.className = "bubble";
  b.innerHTML = formatBold(content);

  msg.appendChild(av);
  msg.appendChild(b);
  chatEl.appendChild(msg);

  chatEl.scrollTo({ top: chatEl.scrollHeight, behavior:"smooth" });
}

// ---------- Inline Channel Form ----------
function showChannelForm(platform){
  const existing = chatEl.querySelector(".form-card");
  if (existing) existing.remove();

  const card = document.createElement("div");
  card.className = "form-card green";
  card.innerHTML = `
    <div class="cf-title">📱 Crea il tuo canale${platform ? " su " + platform : ""}</div>
    <div class="cf-field">
      <span class="cf-label">Piattaforma</span>
      <select class="cf-input" id="cfPlatform">
        <option value="TikTok" ${platform==="TikTok"?"selected":""}>TikTok</option>
        <option value="Instagram" ${platform==="Instagram"?"selected":""}>Instagram</option>
        <option value="YouTube" ${platform==="YouTube"?"selected":""}>YouTube</option>
        <option value="Facebook" ${platform==="Facebook"?"selected":""}>Facebook</option>
        <option value="X" ${platform==="X"?"selected":""}>X</option>
        <option value="Snapchat" ${platform==="Snapchat"?"selected":""}>Snapchat</option>
        <option value="WhatsApp" ${platform==="WhatsApp"?"selected":""}>WhatsApp</option>
      </select>
    </div>
    <div class="cf-field">
      <span class="cf-label">Nome del canale</span>
      <input class="cf-input" type="text" id="cfName" placeholder="es: GamerITA, IlMioVlog..." maxlength="40">
    </div>
    <div class="cf-field">
      <span class="cf-label">Descrizione</span>
      <input class="cf-input" type="text" id="cfDesc" placeholder="es: Video di gameplay e tricks" maxlength="80">
    </div>
    <div class="cf-row">
      <div class="cf-field">
        <span class="cf-label">Categoria</span>
        <select class="cf-input" id="cfCategory">
          <option value="Gaming">🎮 Gaming</option>
          <option value="Comedy">😂 Comedy</option>
          <option value="Vlog">📹 Vlog</option>
          <option value="Musica">🎵 Musica</option>
          <option value="Cucina">🍕 Food</option>
          <option value="Sport">⚽ Sport</option>
          <option value="Moda">👗 Moda</option>
          <option value="Tech">💻 Tech</option>
          <option value="Arte">🎨 Arte</option>
          <option value="Educazione">📚 Educazione</option>
          <option value="Altro">✨ Altro</option>
        </select>
      </div>
      <div class="cf-field">
        <span class="cf-label">Emoji</span>
        <input class="cf-input" type="text" id="cfEmoji" placeholder="🎮" maxlength="4" style="text-align:center;font-size:20px">
      </div>
    </div>
    <button class="cf-submit" id="cfSubmit" type="button">Crea Canale 🚀</button>
  `;

  chatEl.appendChild(card);
  chatEl.scrollTo({ top: chatEl.scrollHeight, behavior:"smooth" });

  // Auto-set emoji based on category
  const catSelect = card.querySelector("#cfCategory");
  const emojiInput = card.querySelector("#cfEmoji");
  const catEmojis = {"Gaming":"🎮","Comedy":"😂","Vlog":"📹","Musica":"🎵","Cucina":"🍕","Sport":"⚽","Moda":"👗","Tech":"💻","Arte":"🎨","Educazione":"📚","Altro":"✨"};
  emojiInput.value = catEmojis[catSelect.value] || "📱";
  catSelect.addEventListener("change", () => { emojiInput.value = catEmojis[catSelect.value] || "📱"; });

  // Submit handler
  card.querySelector("#cfSubmit").addEventListener("click", () => {
    const plat = card.querySelector("#cfPlatform").value;
    const name = card.querySelector("#cfName").value.trim();
    const desc = card.querySelector("#cfDesc").value.trim();
    const cat = card.querySelector("#cfCategory").value;
    const emoji = card.querySelector("#cfEmoji").value.trim() || "📱";

    if (!name) { card.querySelector("#cfName").focus(); return; }

    // Save the profile
    if (!game.socialProfiles) game.socialProfiles = {};
    game.socialProfiles[plat] = { name, desc, category: cat, avatar: emoji };
    game.socialActive = true;
    if (!(plat in game.social)) game.social[plat] = 0;

    // Remove form and show confirmation
    card.remove();
    addMsg("user", `Ho creato il canale "${name}" su ${plat} (${cat} ${emoji})`);

    // Send to AI as user message so the game knows
    const userText = `Ho appena creato il mio canale "${name}" su ${plat}. Categoria: ${cat}. Descrizione: ${desc}. Adesso voglio iniziare!`;
    history.push({ role: "user", content: userText });

    persist();
    renderStatsPanel();

    // Trigger AI response
    const sys = { role: "system", content: buildSystemPrompt() };
    const recent = history.slice(-20).map(m => ({ role: m.role, content: m.content }));
    const messages = [sys, ...recent];

    callAI(messages).then(reply => {
      const { clean, stateLine } = splitHidden(reply);
      addMsg("ai", clean);
      history.push({ role: "assistant", content: clean });

      const opts = extractOptionsFromText(clean);
      if (opts) lastOptions = opts;

      const prevClock = game.clock;
      const kv = parseState(stateLine);
      applyState(kv);

      const justAte = !!kv.lastMealTime;
      const justDrank = !!kv.lastDrinkTime;
      if (game.clock !== prevClock && (!kv.hunger || !kv.thirst)) {
        autoDecayHungerThirst(prevClock, game.clock, !kv.hunger && !justAte, !kv.thirst && !justDrank);
      }

      persist();
      renderStatsPanel(true);
      refreshOpenModals();
      checkDeath();
    }).catch(err => {
      addMsg("ai", "Errore: " + (err?.message || err));
    });
  });
}

// Detect when AI response suggests opening a channel → show form
function maybeShowChannelForm(aiText){
  if (!aiText) return;
  const lower = aiText.toLowerCase();
  // Detect if Jax is asking for channel info
  const triggers = ["nome del canale", "creare il tuo canale", "creazione del tuo canale", "informazioni per creare", "apri un canale", "crea il tuo canale"];
  for (const t of triggers){
    if (lower.includes(t)){
      // Try to detect platform from text
      let platform = "";
      const platforms = ["TikTok","Instagram","YouTube","Facebook","Snapchat"];
      for (const p of platforms){
        if (lower.includes(p.toLowerCase())) { platform = p; break; }
      }
      showChannelForm(platform);
      return;
    }
  }
}

// ---------- Inline Business Form ----------
function showBusinessForm(bizType){
  const existing = chatEl.querySelector(".form-card");
  if (existing) existing.remove();

  const card = document.createElement("div");
  card.className = "form-card red";
  card.innerHTML = `
    <div class="cf-title">🏪 Apri la tua Attività</div>
    <div class="cf-field">
      <span class="cf-label">Nome attività</span>
      <input class="cf-input" type="text" id="bfName" placeholder="es: Bar da Mario, TechFactory..." maxlength="40">
    </div>
    <div class="cf-field">
      <span class="cf-label">Tipo di attività</span>
      <select class="cf-input" id="bfType">
        <option value="Minuscolo locale" ${bizType==="fabbrica"?"":"selected"}>🏪 Minuscolo locale (€3.000)</option>
        <option value="Piccolo locale">🏬 Piccolo locale (€15.000)</option>
        <option value="Locale medio" ${bizType==="locale medio"?"selected":""}>🏢 Locale medio (€50.000)</option>
        <option value="Locale grande" ${bizType==="locale grande"?"selected":""}>🏗️ Locale grande (€120.000)</option>
        <option value="Locale enorme" ${bizType==="locale enorme"?"selected":""}>🏨 Locale enorme (€500.000)</option>
        <option value="Fabbrica" ${bizType==="fabbrica"?"selected":""}>🏭 Fabbrica (€2.000.000)</option>
        <option value="Società di capitali">🏛️ Società di capitali (€15.000.000)</option>
        <option value="Sito web" ${bizType==="sito"?"selected":""}>🌐 Sito web (€150)</option>
        <option value="Newsletter" ${bizType==="newsletter"?"selected":""}>📧 Newsletter (€350)</option>
        <option value="Vendita digitale">💻 Vendita prodotti digitali (€600)</option>
      </select>
    </div>
    <div class="cf-field">
      <span class="cf-label">Descrizione</span>
      <input class="cf-input" type="text" id="bfDesc" placeholder="es: Piccolo bar nel centro città" maxlength="80">
    </div>
    <div class="cf-row">
      <div class="cf-field">
        <span class="cf-label">Emoji</span>
        <input class="cf-input" type="text" id="bfEmoji" placeholder="🏪" maxlength="4" style="text-align:center;font-size:20px">
      </div>
    </div>
    <div class="cf-field" style="background:rgba(248,113,113,.06);border:1px solid rgba(248,113,113,.15);border-radius:12px;padding:10px 12px">
      <span style="font-size:12px;font-weight:800;color:var(--danger)">💸 Costo: <span id="bfCost">€3.000</span></span>
      <span style="font-size:11px;color:var(--muted);display:block;margin-top:2px">Saldo attuale: €${Number(game.money||0).toFixed(2)}</span>
    </div>
    <button class="cf-submit" id="bfSubmit" type="button">Apri Attività 🚀</button>
  `;

  chatEl.appendChild(card);
  chatEl.scrollTo({ top: chatEl.scrollHeight, behavior:"smooth" });

  const costs = {
    "Minuscolo locale":3000,"Piccolo locale":15000,"Locale medio":50000,
    "Locale grande":120000,"Locale enorme":500000,"Fabbrica":2000000,
    "Società di capitali":15000000,"Sito web":150,"Newsletter":350,"Vendita digitale":600
  };
  const typeEmojis = {
    "Minuscolo locale":"🏪","Piccolo locale":"🏬","Locale medio":"🏢",
    "Locale grande":"🏗️","Locale enorme":"🏨","Fabbrica":"🏭",
    "Società di capitali":"🏛️","Sito web":"🌐","Newsletter":"📧","Vendita digitale":"💻"
  };

  const typeSelect = card.querySelector("#bfType");
  const emojiInput = card.querySelector("#bfEmoji");
  const costDisplay = card.querySelector("#bfCost");
  const submitBtn = card.querySelector("#bfSubmit");

  function updateCost(){
    const t = typeSelect.value;
    const c = costs[t] || 0;
    costDisplay.textContent = "€" + c.toLocaleString("it-IT");
    emojiInput.value = typeEmojis[t] || "🏪";
    const canAfford = Number(game.money||0) >= c;
    submitBtn.disabled = !canAfford;
    submitBtn.textContent = canAfford ? "Apri Attività 🚀" : "Non hai abbastanza soldi";
  }
  updateCost();
  typeSelect.addEventListener("change", updateCost);

  submitBtn.addEventListener("click", () => {
    const name = card.querySelector("#bfName").value.trim();
    const type = typeSelect.value;
    const desc = card.querySelector("#bfDesc").value.trim();
    const emoji = card.querySelector("#bfEmoji").value.trim() || "🏪";
    const cost = costs[type] || 0;

    if (!name) { card.querySelector("#bfName").focus(); return; }
    if (Number(game.money||0) < cost) return;

    if (!game.businesses) game.businesses = [];
    game.businesses.push({
      id: "b" + Date.now().toString(36),
      name, type, investment: cost,
      revenue: 0, expenses: 0,
      desc, emoji, dayOpened: game.day
    });
    game.money = Number(game.money||0) - cost;
    game.moneyActive = true;

    card.remove();
    addMsg("user", `Ho aperto "${name}" (${type} ${emoji}) per €${cost.toLocaleString("it-IT")}`);

    const userText = `Ho appena aperto la mia attività "${name}" di tipo ${type}. Ho speso €${cost}. Descrizione: ${desc}. Come va il mio business?`;
    history.push({ role: "user", content: userText });

    persist();
    renderStatsPanel();

    const sys = { role: "system", content: buildSystemPrompt() };
    const recent = history.slice(-20).map(m => ({ role: m.role, content: m.content }));
    const messages = [sys, ...recent];

    callAI(messages).then(reply => {
      const { clean, stateLine } = splitHidden(reply);
      addMsg("ai", clean);
      history.push({ role: "assistant", content: clean });
      const opts = extractOptionsFromText(clean);
      if (opts) lastOptions = opts;
      const prevClock = game.clock;
      const kv = parseState(stateLine);
      applyState(kv);
      const justAte = !!kv.lastMealTime;
      const justDrank = !!kv.lastDrinkTime;
      if (game.clock !== prevClock && (!kv.hunger || !kv.thirst)) {
        autoDecayHungerThirst(prevClock, game.clock, !kv.hunger && !justAte, !kv.thirst && !justDrank);
      }
      persist();
      renderStatsPanel(true);
      refreshOpenModals();
      checkDeath();
    }).catch(err => {
      addMsg("ai", "Errore: " + (err?.message || err));
    });
  });
}

function maybeShowBusinessForm(aiText){
  if (!aiText) return;
  const lower = aiText.toLowerCase();
  const triggers = ["aprire un'attività","aprire un locale","aprire una fabbrica","avviare un business","vuoi aprire","investire in un","aprire un negozio","aprire un bar","creare un'attività","aprire un commercio"];
  for (const t of triggers){
    if (lower.includes(t)){
      let bizType = "";
      if (lower.includes("fabbrica")) bizType = "fabbrica";
      else if (lower.includes("sito")) bizType = "sito";
      else if (lower.includes("newsletter")) bizType = "newsletter";
      else if (lower.includes("locale grande")) bizType = "locale grande";
      else if (lower.includes("locale medio")) bizType = "locale medio";
      else if (lower.includes("locale enorme")) bizType = "locale enorme";
      showBusinessForm(bizType);
      return;
    }
  }
}

// ---------- Inline Vacation Form (BLUE) ----------
function showVacationForm(){
  const existing = chatEl.querySelector(".form-card");
  if (existing) existing.remove();

  let countryOpts = '';
  for (const c of VACATION_COUNTRIES){
    countryOpts += '<option value="' + c.name + '">' + c.emoji + ' ' + c.name + ' (€' + c.daily + '/giorno)</option>';
  }

  const card = document.createElement("div");
  card.className = "form-card blue";
  card.innerHTML =
    '<div class="cf-title">🏖️ Prenota la tua Vacanza</div>' +
    '<div class="cf-field"><span class="cf-label">Destinazione</span><select class="cf-input" id="vfCountry">' + countryOpts + '</select></div>' +
    '<div class="cf-row">' +
      '<div class="cf-field"><span class="cf-label">Durata (giorni)</span><select class="cf-input" id="vfDays"><option value="3">3 giorni</option><option value="5">5 giorni</option><option value="7" selected>1 settimana</option><option value="10">10 giorni</option><option value="14">2 settimane</option><option value="21">3 settimane</option><option value="28">4 settimane (max)</option></select></div>' +
      '<div class="cf-field"><span class="cf-label">Stile di vita</span><select class="cf-input" id="vfStyle"><option value="basso">🏕️ Basso (-30%)</option><option value="standard" selected>🏨 Standard</option><option value="alto">✨ Alto (+50%)</option><option value="altissimo">👑 Altissimo (+120%)</option></select></div>' +
    '</div>' +
    '<div class="cf-field" style="background:rgba(59,130,246,.06);border:1px solid rgba(59,130,246,.2);border-radius:12px;padding:10px 12px">' +
      '<span style="font-size:12px;font-weight:800;color:rgb(96,165,250)">💸 Costo totale: <span id="vfCost">€0</span></span>' +
      '<span style="font-size:11px;color:var(--muted);display:block;margin-top:2px">Saldo: €' + Number(game.money||0).toFixed(2) + '</span>' +
      '<span style="font-size:10px;color:var(--muted);display:block;margin-top:2px" id="vfStyleNote"></span>' +
    '</div>' +
    '<button class="cf-submit" id="vfSubmit" type="button">Parti in Vacanza ✈️</button>';

  chatEl.appendChild(card);
  chatEl.scrollTo({top:chatEl.scrollHeight,behavior:"smooth"});

  const countryEl = card.querySelector("#vfCountry");
  const daysEl = card.querySelector("#vfDays");
  const styleEl = card.querySelector("#vfStyle");
  const costEl = card.querySelector("#vfCost");
  const noteEl = card.querySelector("#vfStyleNote");
  const submitBtn = card.querySelector("#vfSubmit");

  const styleMult = {basso:0.7, standard:1, alto:1.5, altissimo:2.2};
  const styleNotes = {
    basso:"⚠️ Dormi scomodo, meno energie, esperienza basic",
    standard:"Esperienza normale e confortevole",
    alto:"Comfort extra, cibo migliore, hotel 4 stelle",
    altissimo:"Lusso totale, suite, ristoranti stellati, esperienze VIP"
  };

  function updateCost(){
    const country = VACATION_COUNTRIES.find(c => c.name === countryEl.value);
    if (!country) return;
    const days = Number(daysEl.value);
    const mult = styleMult[styleEl.value] || 1;
    const total = Math.round(country.daily * days * mult);
    costEl.textContent = "€" + total.toLocaleString("it-IT");
    noteEl.textContent = styleNotes[styleEl.value] || "";
    const canAfford = Number(game.money||0) >= total;
    submitBtn.disabled = !canAfford;
    submitBtn.textContent = canAfford ? "Parti in Vacanza ✈️" : "Non hai abbastanza soldi";
  }
  updateCost();
  countryEl.addEventListener("change", updateCost);
  daysEl.addEventListener("change", updateCost);
  styleEl.addEventListener("change", updateCost);

  submitBtn.addEventListener("click", () => {
    const country = VACATION_COUNTRIES.find(c => c.name === countryEl.value);
    if (!country) return;
    const days = Number(daysEl.value);
    const style = styleEl.value;
    const mult = styleMult[style] || 1;
    const total = Math.round(country.daily * days * mult);
    if (Number(game.money||0) < total) return;

    // Save vacation
    game.money = Number(game.money||0) - total;
    game.onVacation = true;
    game.vacationData = {
      country: country.name, emoji: country.emoji, style: style,
      days: days, dayStart: game.day, dailyCost: Math.round(country.daily * mult),
      visits: [], totalCost: total, attractions: [...country.attractions]
    };
    if (!game._missionFlags) game._missionFlags = {};
    game._missionFlags.vacation = true;
    game._missionFlags.vacationCount = (game._missionFlags.vacationCount||0) + 1;
    if (style === "altissimo" || style === "alto") game._missionFlags.luxVacation = true;
    if (style === "basso") game._missionFlags.budgetVacation = true;
    if (days >= 28) game._missionFlags.longVacation = true;

    card.remove();
    addMsg("user", "Parto in vacanza " + country.emoji + " " + country.name + " per " + days + " giorni (stile " + style + ") — €" + total.toLocaleString("it-IT"));

    const userText = "Ho prenotato una vacanza a " + country.name + " per " + days + " giorni con stile " + style + ". Ho speso €" + total + ". Sono appena arrivato! Descrivimi l'arrivo e cosa posso visitare. Posso visitare massimo 3 cose al giorno. Le attrazioni disponibili sono: " + country.attractions.join(", ") + ". Ogni giorno in vacanza il tempo avanza di 1 giorno.";
    history.push({role:"user", content: userText});

    persist();
    renderStatsPanel();

    const sys = {role:"system", content: buildSystemPrompt()};
    const recent = history.slice(-20).map(m => ({role:m.role, content:m.content}));
    callAI([sys,...recent]).then(reply => {
      const {clean, stateLine} = splitHidden(reply);
      addMsg("ai", clean);
      history.push({role:"assistant", content: clean});
      const opts = extractOptionsFromText(clean);
      if (opts) lastOptions = opts;
      const prevClock = game.clock;
      const kv = parseState(stateLine);
      applyState(kv);
      persist();
      renderStatsPanel(true);
      refreshOpenModals();
      checkDeath();
    }).catch(err => addMsg("ai","Errore: "+(err?.message||err)));
  });
}

function maybeShowVacationForm(aiText){
  if (!aiText) return;
  const lower = aiText.toLowerCase();
  const triggers = ["vuoi andare in vacanza","prenotare una vacanza","dove vuoi andare in vacanza","organizzare una vacanza","partire per una vacanza","scegli la destinazione"];
  for (const t of triggers){
    if (lower.includes(t)){ showVacationForm(); return; }
  }
}

// ---------- Generic Catalog Form Builder ----------
function showCatalogForm(config){
  const existing = chatEl.querySelector(".form-card");
  if (existing) existing.remove();

  const card = document.createElement("div");
  card.className = "form-card " + config.color;

  let optsHtml = '';
  for (const item of config.items){
    const label = item.emoji + ' ' + item.name + (item.price != null ? ' (€' + item.price.toLocaleString("it-IT") + ')' : '') + (item.monthly ? ' +€' + item.monthly + '/mese' : '');
    optsHtml += '<option value="' + item.name + '">' + label + '</option>';
  }

  let extraFields = config.extraFields || '';
  let infoBox = config.infoColor || 'rgba(139,92,246,.06)';
  let infoBorder = config.infoBorder || 'rgba(139,92,246,.15)';
  let infoTextColor = config.infoTextColor || 'var(--accent2)';

  card.innerHTML =
    '<div class="cf-title">' + config.icon + ' ' + config.title + '</div>' +
    '<div class="cf-field"><span class="cf-label">' + config.selectLabel + '</span><select class="cf-input" id="cfCatalogSelect">' + optsHtml + '</select></div>' +
    extraFields +
    (config.showName ? '<div class="cf-field"><span class="cf-label">Nome</span><input class="cf-input" type="text" id="cfCatalogName" placeholder="' + (config.namePlaceholder||'Dai un nome...') + '" maxlength="30"></div>' : '') +
    '<div class="cf-field" style="background:' + infoBox + ';border:1px solid ' + infoBorder + ';border-radius:12px;padding:10px 12px">' +
      '<span style="font-size:12px;font-weight:800;color:' + infoTextColor + '">💸 Costo: <span id="cfCatalogCost">€0</span></span>' +
      '<span style="font-size:11px;color:var(--muted);display:block;margin-top:2px">Saldo: €' + Number(game.money||0).toFixed(2) + '</span>' +
      '<span style="font-size:10px;color:var(--muted);display:block;margin-top:2px" id="cfCatalogDesc"></span>' +
    '</div>' +
    '<button class="cf-submit" id="cfCatalogSubmit" type="button">' + config.submitText + '</button>';

  chatEl.appendChild(card);
  chatEl.scrollTo({top:chatEl.scrollHeight,behavior:"smooth"});

  const selectEl = card.querySelector("#cfCatalogSelect");
  const costEl = card.querySelector("#cfCatalogCost");
  const descEl = card.querySelector("#cfCatalogDesc");
  const submitBtn = card.querySelector("#cfCatalogSubmit");

  function update(){
    const item = config.items.find(i => i.name === selectEl.value);
    if (!item) return;
    const price = item.price || 0;
    costEl.textContent = '€' + price.toLocaleString("it-IT");
    descEl.textContent = item.desc || '';
    const canAfford = Number(game.money||0) >= price;
    submitBtn.disabled = !canAfford;
    submitBtn.textContent = canAfford ? config.submitText : 'Non hai abbastanza soldi';
  }
  update();
  selectEl.addEventListener("change", update);

  submitBtn.addEventListener("click", () => {
    const item = config.items.find(i => i.name === selectEl.value);
    if (!item) return;
    const price = item.price || 0;
    if (Number(game.money||0) < price) return;
    const customName = config.showName ? (card.querySelector("#cfCatalogName")?.value?.trim() || item.name) : item.name;

    game.money = Number(game.money||0) - price;
    game.moneyActive = true;
    if (!game._missionFlags) game._missionFlags = {};

    // Apply specific logic
    config.onPurchase(item, customName, card);

    card.remove();
    const msg = config.purchaseMsg(item, customName, price);
    addMsg("user", msg);
    history.push({role:"user", content: msg});
    persist();
    renderStatsPanel();

    // AI response
    const sys = {role:"system",content:buildSystemPrompt()};
    const recent = history.slice(-20).map(m=>({role:m.role,content:m.content}));
    callAI([sys,...recent]).then(reply => {
      const {clean,stateLine} = splitHidden(reply);
      addMsg("ai",clean);
      history.push({role:"assistant",content:clean});
      const opts = extractOptionsFromText(clean);
      if (opts) lastOptions = opts;
      applyState(parseState(stateLine));
      recalcXP(); updateFame();
      { const _cm = checkMissions(); if (_cm && _cm.length > 0) for (const _m of _cm) addMsg("ai", "🏆 **MISSIONE COMPLETATA!** " + _m.text + " (+" + _m.xpReward + " XP)"); }
      persist(); renderStatsPanel(true); refreshOpenModals(); checkDeath();
    }).catch(err => addMsg("ai","Errore: "+(err?.message||err)));
  });
}

// --- HOUSE FORM (white) ---
function showHouseForm(){
  showCatalogForm({
    color:"white", icon:"🏠", title:"Compra/Affitta Casa",
    selectLabel:"Tipo di casa", items: HOUSES, showName:false,
    infoBox:"rgba(200,200,210,.06)", infoBorder:"rgba(200,200,210,.2)", infoTextColor:"rgba(220,220,230,.9)",
    submitText:"Compra Casa 🏠",
    onPurchase(item){ game.house = {name:item.name,price:item.price,monthly:item.monthly,desc:item.desc,emoji:item.emoji}; },
    purchaseMsg(item,_,price){ return 'Ho comprato: '+item.emoji+' '+item.name+' per €'+price.toLocaleString("it-IT"); }
  });
}

// --- RESTAURANT FORM (brown) ---
function showRestaurantForm(){
  const existing = chatEl.querySelector(".form-card");
  if (existing) existing.remove();

  let restOpts = '';
  for (const r of RESTAURANTS) restOpts += '<option value="'+r.name+'">'+r.emoji+' '+r.name+' ('+r.type+')</option>';

  const card = document.createElement("div");
  card.className = "form-card brown";
  card.innerHTML =
    '<div class="cf-title">🍽️ Vai al Ristorante</div>'+
    '<div class="cf-field"><span class="cf-label">Ristorante</span><select class="cf-input" id="rfRest">'+restOpts+'</select></div>'+
    '<div class="cf-field"><span class="cf-label">Cosa ordini?</span><div id="rfDishes"></div></div>'+
    '<div class="cf-field" style="background:rgba(180,120,60,.06);border:1px solid rgba(180,120,60,.2);border-radius:12px;padding:10px 12px">'+
      '<span style="font-size:12px;font-weight:800;color:rgb(210,150,80)">💸 Totale: <span id="rfTotal">€0</span> · 🍔 Fame: +<span id="rfHunger">0</span> · ⚡ Energia: +<span id="rfEnergy">0</span></span>'+
      '<span style="font-size:11px;color:var(--muted);display:block;margin-top:2px">Saldo: €'+Number(game.money||0).toFixed(2)+'</span>'+
    '</div>'+
    '<button class="cf-submit" id="rfSubmit" type="button">Ordina 🍽️</button>';

  chatEl.appendChild(card);
  chatEl.scrollTo({top:chatEl.scrollHeight,behavior:"smooth"});

  const restEl = card.querySelector("#rfRest");
  const dishesEl = card.querySelector("#rfDishes");
  const totalEl = card.querySelector("#rfTotal");
  const hungerEl = card.querySelector("#rfHunger");
  const energyEl = card.querySelector("#rfEnergy");
  const submitBtn = card.querySelector("#rfSubmit");
  let selected = {};

  function renderDishes(){
    const rest = RESTAURANTS.find(r=>r.name===restEl.value);
    if (!rest) return;
    selected = {};
    let html = '';
    for (const d of rest.dishes){
      html += '<label style="display:flex;align-items:center;gap:8px;padding:4px 0;font-size:12px;color:var(--text);cursor:pointer"><input type="checkbox" data-dish="'+d.name+'" style="accent-color:rgb(180,120,60)"> '+d.name+' <span style="color:var(--muted)">€'+d.price+'</span></label>';
    }
    dishesEl.innerHTML = html;
    dishesEl.querySelectorAll('input').forEach(cb => cb.addEventListener('change', updateTotal));
    updateTotal();
  }

  function updateTotal(){
    const rest = RESTAURANTS.find(r=>r.name===restEl.value);
    if (!rest) return;
    let total=0, hunger=0, energy=0;
    dishesEl.querySelectorAll('input:checked').forEach(cb => {
      const d = rest.dishes.find(x=>x.name===cb.dataset.dish);
      if (d){ total+=d.price; hunger+=d.hunger||0; energy+=d.energy||0; }
    });
    totalEl.textContent = '€'+total;
    hungerEl.textContent = String(hunger);
    energyEl.textContent = String(energy);
    const canAfford = Number(game.money||0)>=total && total>0;
    submitBtn.disabled = !canAfford;
    submitBtn.textContent = total===0 ? 'Seleziona qualcosa' : canAfford ? 'Ordina 🍽️' : 'Non hai abbastanza soldi';
  }

  renderDishes();
  restEl.addEventListener("change", renderDishes);

  submitBtn.addEventListener("click", () => {
    const rest = RESTAURANTS.find(r=>r.name===restEl.value);
    if (!rest) return;
    let total=0,hunger=0,energy=0,thirst=0,ordered=[];
    dishesEl.querySelectorAll('input:checked').forEach(cb => {
      const d = rest.dishes.find(x=>x.name===cb.dataset.dish);
      if (d){ total+=d.price; hunger+=d.hunger||0; energy+=d.energy||0; thirst+=d.thirst||0; ordered.push(d.name); }
    });
    if (total===0||Number(game.money||0)<total) return;

    game.money = Number(game.money||0)-total;
    game.hunger = Math.min(100,(game.hunger||0)+hunger);
    game.thirst = Math.min(100,(game.thirst||0)+thirst);
    game.energy = Math.min(100,(game.energy||0)+energy);
    game.lastMealTime = game.clock;
    game.lastMealDay = game.day;
    if (thirst>0){ game.lastDrinkTime=game.clock; game.lastDrinkDay=game.day; }
    if (!game._missionFlags) game._missionFlags={};
    game._missionFlags.ateAtRestaurant = true;
    if (rest.type==="lusso") game._missionFlags.luxRestaurant = true;

    card.remove();
    const msg = 'Ho mangiato al '+rest.emoji+' '+rest.name+': '+ordered.join(', ')+' (€'+total+')';
    addMsg("user",msg);
    history.push({role:"user",content:msg+'. Fame recuperata: +'+hunger+', energia: +'+energy});
    persist(); renderStatsPanel();

    const sys={role:"system",content:buildSystemPrompt()};
    const recent=history.slice(-20).map(m=>({role:m.role,content:m.content}));
    callAI([sys,...recent]).then(reply=>{
      const{clean,stateLine}=splitHidden(reply);
      addMsg("ai",clean);history.push({role:"assistant",content:clean});
      const opts=extractOptionsFromText(clean);if(opts)lastOptions=opts;
      applyState(parseState(stateLine));recalcXP();updateFame();
      { const _cm = checkMissions(); if (_cm && _cm.length > 0) for (const _m of _cm) addMsg("ai", "🏆 **MISSIONE COMPLETATA!** " + _m.text + " (+" + _m.xpReward + " XP)"); }
      persist();renderStatsPanel(true);refreshOpenModals();checkDeath();
    }).catch(err=>addMsg("ai","Errore: "+(err?.message||err)));
  });
}

// --- PET FORM (purple) ---
function showPetForm(){
  showCatalogForm({
    color:"purple", icon:"🐾", title:"Adotta un Animale",
    selectLabel:"Animale", items: PETS.map(p=>({...p, name:p.species, price:p.price, desc:'Costo mensile: €'+p.monthly})),
    showName:true, namePlaceholder:"Come lo chiami?",
    infoBox:"rgba(168,85,247,.06)", infoBorder:"rgba(168,85,247,.2)", infoTextColor:"rgb(192,132,252)",
    submitText:"Adotta 🐾",
    onPurchase(item,customName){ const pet=PETS.find(p=>p.species===item.name); game.pet={name:customName,species:item.name,emoji:item.emoji,dayAdopted:game.day,monthly:pet?.monthly||0}; if(!game._missionFlags)game._missionFlags={}; game._missionFlags.gotPet=true; if(pet?.flag)game._missionFlags[pet.flag]=true; },
    purchaseMsg(item,customName,price){ return 'Ho adottato '+item.emoji+' '+customName+' ('+item.name+') per €'+price.toLocaleString("it-IT"); }
  });
}

// --- VEHICLE FORM (gray) ---
function showVehicleForm(){
  showCatalogForm({
    color:"gray", icon:"🚗", title:"Concessionaria",
    selectLabel:"Veicolo", items: VEHICLES, showName:false,
    infoBox:"rgba(120,120,140,.06)", infoBorder:"rgba(120,120,140,.2)", infoTextColor:"rgba(180,180,200,.9)",
    submitText:"Compra 🚗",
    onPurchase(item){ game.vehicle={name:item.name,type:item.name,price:item.price,emoji:item.emoji}; if(!game._missionFlags)game._missionFlags={}; if(item.flag)game._missionFlags[item.flag]=true; },
    purchaseMsg(item,_,price){ return 'Ho comprato '+item.emoji+' '+item.name+' per €'+price.toLocaleString("it-IT"); }
  });
}

// --- GYM FORM (orange) ---
function showGymForm(){
  showCatalogForm({
    color:"orange", icon:"🏋️", title:"Iscriviti in Palestra",
    selectLabel:"Tipo palestra", items: GYM_TYPES.map(g=>({...g,price:g.monthly})),
    showName:false,
    infoBox:"rgba(249,115,22,.06)", infoBorder:"rgba(249,115,22,.2)", infoTextColor:"rgb(249,115,22)",
    submitText:"Iscriviti 🏋️",
    onPurchase(item){ game.gym={type:item.name,monthlyFee:item.price,dayJoined:game.day,emoji:item.emoji}; game._missionFlags.wentGym=true; },
    purchaseMsg(item,_,price){ return 'Mi sono iscritto a '+item.emoji+' '+item.name+' (€'+price+'/mese)'; }
  });
}

// --- TECH FORM (darkblue) ---
function showTechForm(){
  showCatalogForm({
    color:"darkblue", icon:"📱", title:"Negozio Tech",
    selectLabel:"Prodotto", items: TECH_SHOP, showName:false,
    infoBox:"rgba(30,64,175,.06)", infoBorder:"rgba(30,64,175,.2)", infoTextColor:"rgb(96,130,250)",
    submitText:"Compra 📱",
    onPurchase(item){ if(!game._missionFlags)game._missionFlags={}; if(item.flag)game._missionFlags[item.flag]=true; },
    purchaseMsg(item,_,price){ return 'Ho comprato '+item.emoji+' '+item.name+' per €'+price.toLocaleString("it-IT"); }
  });
}

// --- CASINO FORM (gold) ---
function showCasinoForm(){
  const existing = chatEl.querySelector(".form-card");
  if (existing) existing.remove();
  let opts='';
  for(const g of CASINO_GAMES) opts+='<option value="'+g.name+'">'+g.emoji+' '+g.name+' (min €'+g.minBet+' — max €'+g.maxBet+')</option>';

  const card=document.createElement("div");
  card.className="form-card gold";
  card.innerHTML=
    '<div class="cf-title">🎰 Casinò</div>'+
    '<div class="cf-field"><span class="cf-label">Gioco</span><select class="cf-input" id="casinoGame">'+opts+'</select></div>'+
    '<div class="cf-field"><span class="cf-label">Puntata (€)</span><input class="cf-input" type="number" id="casinoBet" min="2" max="5000" value="10"></div>'+
    '<div class="cf-field" style="background:rgba(234,179,8,.06);border:1px solid rgba(234,179,8,.2);border-radius:12px;padding:10px 12px">'+
      '<span style="font-size:12px;font-weight:800;color:rgb(250,204,21)">Saldo: €'+Number(game.money||0).toFixed(2)+'</span>'+
    '</div>'+
    '<button class="cf-submit" id="casinoSubmit" type="button">Gioca! 🎰</button>';

  chatEl.appendChild(card);
  chatEl.scrollTo({top:chatEl.scrollHeight,behavior:"smooth"});

  card.querySelector("#casinoSubmit").addEventListener("click",()=>{
    const g=CASINO_GAMES.find(x=>x.name===card.querySelector("#casinoGame").value);
    if(!g)return;
    let bet=Number(card.querySelector("#casinoBet").value);
    if(!bet||bet<g.minBet)bet=g.minBet;
    if(bet>g.maxBet)bet=g.maxBet;
    if(bet>Number(game.money||0))return;

    const won=Math.random()<g.odds;
    const winAmount=won?Math.round(bet*(1+Math.random()*2)):0;
    game.money=Number(game.money||0)-bet+winAmount;
    game.moneyActive=true;
    if(!game._missionFlags)game._missionFlags={};
    game._missionFlags.gambled=true;
    if(won)game._missionFlags.wonBet=true; else game._missionFlags.lostBet=true;

    card.remove();
    const msg=won?'🎰 Ho giocato a '+g.name+' puntando €'+bet+' e HO VINTO €'+winAmount+'!':'🎰 Ho giocato a '+g.name+' puntando €'+bet+' e ho perso...';
    addMsg("user",msg);
    history.push({role:"user",content:msg});
    persist();renderStatsPanel();

    const sys={role:"system",content:buildSystemPrompt()};
    const recent=history.slice(-20).map(m=>({role:m.role,content:m.content}));
    callAI([sys,...recent]).then(reply=>{
      const{clean,stateLine}=splitHidden(reply);addMsg("ai",clean);history.push({role:"assistant",content:clean});
      const opts=extractOptionsFromText(clean);if(opts)lastOptions=opts;
      applyState(parseState(stateLine));recalcXP();updateFame();
      { const _cm = checkMissions(); if (_cm && _cm.length > 0) for (const _m of _cm) addMsg("ai", "🏆 **MISSIONE COMPLETATA!** " + _m.text + " (+" + _m.xpReward + " XP)"); }
      persist();renderStatsPanel(true);refreshOpenModals();checkDeath();
    }).catch(err=>addMsg("ai","Errore: "+(err?.message||err)));
  });
}

// --- FUN FORM (yellow) ---
function showFunForm(){
  showCatalogForm({
    color:"yellow", icon:"🎪", title:"Tempo Libero",
    selectLabel:"Attività", items: FUN_ACTIVITIES, showName:false,
    infoBox:"rgba(234,179,8,.06)", infoBorder:"rgba(234,179,8,.15)", infoTextColor:"rgb(250,204,21)",
    submitText:"Andiamo! 🎪",
    onPurchase(item){ game.energy=Math.min(100,(game.energy||0)+(item.energy||0)); if(!game._missionFlags)game._missionFlags={}; if(item.flag)game._missionFlags[item.flag]=true; },
    purchaseMsg(item,_,price){ return 'Sono andato a '+item.emoji+' '+item.name+' (€'+price+')'; }
  });
}

// --- HOSPITAL FORM (celeste) ---
function showHospitalForm(){
  const items=[
    {name:"Visita medica",emoji:"🩺",price:30,heal:15,desc:"Check-up generale, +15 salute"},
    {name:"Cure base",emoji:"💊",price:20,heal:10,desc:"Medicine per piccoli malanni, +10 salute"},
    {name:"Cure avanzate",emoji:"💉",price:80,heal:30,desc:"Trattamento completo, +30 salute"},
    {name:"Pronto soccorso",emoji:"🚑",price:150,heal:50,desc:"Emergenza, cura ferite gravi, +50 salute"},
    {name:"Ricovero",emoji:"🏥",price:500,heal:100,desc:"Ricovero completo, salute al massimo"},
  ];
  showCatalogForm({
    color:"celeste", icon:"🏥", title:"Ospedale",
    selectLabel:"Servizio", items:items, showName:false,
    infoBox:"rgba(56,189,248,.06)", infoBorder:"rgba(56,189,248,.2)", infoTextColor:"rgb(56,189,248)",
    submitText:"Curati 🏥",
    onPurchase(item){ game.health=Math.min(100,(game.health||0)+(item.heal||0)); },
    purchaseMsg(item,_,price){ return 'Sono andato in ospedale: '+item.emoji+' '+item.name+' (€'+price+') — +'+item.heal+' salute'; }
  });
}

// --- Detect forms from AI responses ---
// REGOLA: i trigger devono essere INTENZIONALI — Jax propone esplicitamente l'azione al player.
// Parole troppo generiche (es. "animale", "cinema", "tempo libero") vengono usate in
// contesti narrativi e NON devono aprire form da sole. Si richiedono frasi-chiave precise.
function maybeShowForms(aiText){
  if (!aiText) return;
  const l = aiText.toLowerCase();

  // Controlla se c'e' gia' un form aperto — non aprirne un secondo
  const chatEl = document.getElementById("chat");
  if (chatEl && chatEl.querySelector(".form-card")) return;

  // Casa: solo se Jax propone esplicitamente di cercare/comprare casa
  if (l.includes("comprare una casa") || l.includes("cerchi casa") ||
      l.includes("vuoi affittare") || l.includes("trovare casa") ||
      l.includes("scegli la casa") || l.includes("che tipo di casa vuoi"))
    showHouseForm();
  // Ristorante: solo se Jax chiede cosa si vuole mangiare/ordinare
  else if (l.includes("dove vuoi mangiare") || l.includes("scegli cosa ordinare") ||
           l.includes("quale ristorante") || l.includes("cosa vuoi ordinare"))
    showRestaurantForm();
  // Animale: SOLO frasi molto specifiche, non generiche
  else if (l.includes("negozio di animali") || l.includes("adottare un animale") ||
           l.includes("prendere un animale domestico") || l.includes("quale animale vuoi"))
    showPetForm();
  // Veicolo: solo proposte dirette
  else if (l.includes("concessionaria") || l.includes("comprare un veicolo") ||
           l.includes("comprare un'auto") || l.includes("comprare una moto") ||
           l.includes("scegli il veicolo") || l.includes("quale veicolo"))
    showVehicleForm();
  // Palestra: solo iscrizione diretta
  else if (l.includes("iscriverti in palestra") || l.includes("abbonamento palestra") ||
           l.includes("quale palestra") || l.includes("scegli la palestra"))
    showGymForm();
  // Tech: solo acquisto diretto
  else if (l.includes("negozio tech") || l.includes("negozio di elettronica") ||
           l.includes("comprare un telefono") || l.includes("scegli il dispositivo") ||
           l.includes("cosa vuoi comprare in negozio"))
    showTechForm();
  // Casino: solo entrata esplicita
  else if (l.includes("vuoi giocare d'azzardo") || l.includes("slot machine") ||
           l.includes("tavolo da gioco") || l.includes("al casinò") ||
           (l.includes("casinò") && (l.includes("entri") || l.includes("gioca") || l.includes("scommetti"))))
    showCasinoForm();
  // Tempo libero: SOLO se Jax chiede esplicitamente cosa fare, non solo menziona le attività
  else if (l.includes("cosa vuoi fare di divertente") || l.includes("cosa vuoi fare nel tempo libero") ||
           l.includes("scegli un'attività di svago") || l.includes("come vuoi divertirti") ||
           l.includes("cosa vuoi fare stasera") || l.includes("vuoi andare al cinema") ||
           l.includes("vuoi andare a bowling"))
    showFunForm();
  // Ospedale/farmacia: solo se c'e' una proposta esplicita di cura
  else if (l.includes("andare in ospedale") || l.includes("andare in farmacia") ||
           l.includes("visita medica") || l.includes("curarti") ||
           l.includes("pronto soccorso") || l.includes("dal dottore"))
    showHospitalForm();
}

// ---------- Vacation Diary Modal ----------
function renderVacationDiary(){
  const body = document.getElementById("diaryModalBody");
  if (!body) return;
  const diary = game.vacationDiary || [];

  if (diary.length === 0 && !game.onVacation){
    body.innerHTML = '<div class="modal-empty">Nessun viaggio ancora. Parti in vacanza per iniziare il tuo diario! ✈️</div>';
    return;
  }

  let html = '';
  // Current vacation
  if (game.onVacation && game.vacationData){
    const v = game.vacationData;
    const daysIn = (game.day||1) - v.dayStart + 1;
    html += '<div style="background:rgba(59,130,246,.08);border:1px solid rgba(59,130,246,.25);border-radius:14px;padding:14px;margin-bottom:8px">';
    html += '<div style="font-weight:900;font-size:14px;color:rgb(96,165,250)">' + (v.emoji||"✈️") + ' IN CORSO: ' + v.country + '</div>';
    html += '<div style="font-size:12px;color:var(--muted);margin-top:4px">Giorno ' + daysIn + '/' + v.days + ' · Stile: ' + v.style + ' · Costo: €' + (v.totalCost||0).toLocaleString("it-IT") + '</div>';
    if (v.visits && v.visits.length > 0){
      html += '<div style="margin-top:6px;font-size:11px;color:var(--text)">';
      for (const vis of v.visits) html += '<div>📍 ' + vis.name + ' (giorno ' + vis.day + ')</div>';
      html += '</div>';
    }
    html += '</div>';
  }

  // Past trips
  for (const trip of [...diary].reverse()){
    html += '<div class="biz-card" style="border-color:rgba(59,130,246,.2)">';
    html += '<div class="biz-card-main" style="cursor:default">';
    html += '<div class="biz-avatar" style="background:linear-gradient(135deg,rgba(59,130,246,.4),rgba(96,165,250,.2))">' + (trip.emoji||"✈️") + '</div>';
    html += '<div class="biz-info">';
    html += '<div class="biz-type" style="color:rgb(96,165,250)">' + trip.country + '</div>';
    html += '<div class="biz-name">' + trip.days + ' giorni · Stile ' + trip.style + '</div>';
    html += '<div class="biz-desc">Giorno ' + trip.dayStart + '-' + trip.dayEnd + ' · €' + (trip.totalCost||0).toLocaleString("it-IT") + '</div>';
    if (trip.visits && trip.visits.length > 0){
      html += '<div style="margin-top:4px;font-size:10px;color:var(--muted)">';
      for (const vis of trip.visits) html += '📍 ' + vis.name + ' ';
      html += '</div>';
    }
    html += '</div></div></div>';
  }

  body.innerHTML = html;
}

// ---------- Register Modal ----------
let _currentRegTab = "voti";
function renderRegisterModal(tab){
  const tabs = document.getElementById("registerTabs");
  const body = document.getElementById("registerModalBody");
  if (!tabs || !body) return;
  if (!tab) tab = _currentRegTab;
  _currentRegTab = tab;

  const reg = game.register || {homework:[], grades:[], notes:[]};
  const sections = {
    "📝 Voti": {key:"grades", data: reg.grades||[]},
    "📚 Compiti": {key:"homework", data: reg.homework||[]},
    "⚠️ Note": {key:"notes", data: reg.notes||[]},
  };

  // Tabs
  let tabsHtml = '';
  for (const [label, sec] of Object.entries(sections)){
    const isActive = label.includes(tab) || (tab === "voti" && label.includes("Voti")) || (tab === "compiti" && label.includes("Compiti")) || (tab === "note" && label.includes("Note"));
    const shortKey = sec.key;
    tabsHtml += '<button class="mission-tab' + (isActive?' active':'') + '" data-regtab="' + shortKey + '">' + label + ' <span class="tab-count">' + sec.data.length + '</span></button>';
  }
  tabs.innerHTML = tabsHtml;
  tabs.querySelectorAll('.mission-tab').forEach(btn => {
    btn.addEventListener('click', () => renderRegisterModal(btn.getAttribute('data-regtab')));
  });

  // Content
  let data = [];
  if (tab === "grades" || tab === "voti") data = reg.grades || [];
  else if (tab === "homework" || tab === "compiti") data = reg.homework || [];
  else if (tab === "notes" || tab === "note") data = reg.notes || [];

  if (data.length === 0){
    body.innerHTML = '<div class="modal-empty">Niente qui per ora.</div>';
    return;
  }

  let html = '';
  for (const item of [...data].reverse()){
    if (typeof item === "string"){
      html += '<div class="mission-item"><span class="mi-icon">📌</span><span class="mi-text">' + item + '</span></div>';
    } else if (item && typeof item === "object") {
      // Object with subject, grade, date, etc
      const icon = tab === "notes" || tab === "note" ? "⚠️" : tab === "homework" || tab === "compiti" ? "📚" : "📝";
      let text = '';
      if (item.subject) text += '<b>' + item.subject + '</b> ';
      if (item.grade != null) text += '<span style="color:' + (item.grade >= 6 ? 'var(--ok)' : 'var(--danger)') + ';font-weight:900">' + item.grade + '</span> ';
      if (item.desc || item.text) text += '<span style="color:var(--muted)">' + (item.desc || item.text) + '</span>';
      if (item.day) text += ' <span style="font-size:9px;color:var(--muted)">(giorno ' + item.day + ')</span>';
      html += '<div class="mission-item"><span class="mi-icon">' + icon + '</span><span class="mi-text">' + text + '</span></div>';
    }
  }
  body.innerHTML = html;
}

// ---------- Leaderboard Modal ----------
let _lbTab = "locale";
let _worldLeaderboard = null; // cached

async function fetchWorldLeaderboard(){
  try {
    const res = await fetch("/functions/leaderboard");
    if (res.ok) return await res.json();
  } catch(e) { console.error("Leaderboard fetch error:", e); }
  return null;
}

function getOrCreatePlayerId(){
  const KEY = "unaltravita_playerid";
  let id = localStorage.getItem(KEY);
  if (!id) {
    // Genera ID univoco permanente: timestamp + random
    id = Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
    localStorage.setItem(KEY, id);
  }
  return id;
}

async function submitToWorldLeaderboard(nickname){
  try {
    // Calculate live score
    const abilities = Object.entries(game.abilities || {});
    const totalPts = abilities.reduce((a,[,v]) => a + v, 0);
    const followers = followersTotal();
    const completedM = (game.completedMissions || []).length;
    const friends = Object.values(game.npcTrust || {}).filter(v => v >= 70).length;
    const businesses = (game.businesses || []).length;
    const vacations = (game.vacationDiary || []).length;
    const channels = Object.keys(game.socialProfiles || {}).length;
    const liveScore = Math.min(100, Math.round(
      (game.day || 1) * 0.05 +
      (game.level || 1) * 0.3 +
      Math.min(20, completedM * 0.2) +
      Math.min(15, totalPts * 0.02) +
      Math.min(10, followers * 0.0001) +
      Math.min(10, Number(game.money || 0) * 0.0001) +
      Math.min(5, businesses * 2) +
      Math.min(5, friends * 1) +
      Math.min(5, vacations * 1.5) +
      Math.min(5, channels * 1.5)
    ));

    const res = await fetch("/functions/leaderboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        playerId: getOrCreatePlayerId(),
        nickname,
        score: liveScore,
        day: game.day || 1,
        level: game.level || 1,
        money: Number(game.money || 0),
        followers: followers,
        missions: completedM
      })
    });
    if (res.ok) return await res.json();
  } catch(e) { console.error("Leaderboard submit error:", e); }
  return null;
}

function renderLeaderboardModal(tab){
  const tabs = document.getElementById("lbTabs");
  const body = document.getElementById("leaderboardModalBody");
  if (!tabs || !body) return;
  if (tab) _lbTab = tab;

  // Render tabs
  tabs.innerHTML =
    '<button class="mission-tab' + (_lbTab==="locale"?" active":"") + '" data-lbtab="locale">📱 Locale</button>' +
    '<button class="mission-tab' + (_lbTab==="mondiale"?" active":"") + '" data-lbtab="mondiale">🌍 Mondiale</button>';
  tabs.querySelectorAll(".mission-tab").forEach(btn => {
    btn.addEventListener("click", () => renderLeaderboardModal(btn.getAttribute("data-lbtab")));
  });

  if (_lbTab === "locale") {
    renderLocalLeaderboard(body);
  } else {
    renderWorldLeaderboard(body);
  }
}

function renderLocalLeaderboard(body){
  let html = '';
  const completedM = (game.completedMissions||[]).length;
  const totalM = Object.values(MISSION_CATEGORIES).reduce((a,b) => a + b.length, 0);

  html += '<div class="lb-section-title">📊 Vita Attuale</div>';
  html += '<div class="lb-entry current"><div class="lb-medal">🎮</div>';
  html += '<div class="lb-info"><div class="lb-title">Giorno ' + game.day + ' · LV.' + (game.level||1) + '</div>';
  html += '<div class="lb-sub">💰€' + Number(game.money||0).toLocaleString("it-IT") + ' · 👥' + followersTotal().toLocaleString("it-IT") + ' · 🎯' + completedM + '/' + totalM + '</div></div>';
  html += '<div class="lb-score" style="color:var(--accent2)">' + (game.xp||0).toLocaleString("it-IT") + '<br><span style="font-size:9px;color:var(--muted)">XP</span></div></div>';

  const pastLives = [...(game.pastLives||[])].sort((a,b) => b.score - a.score);
  html += '<div class="lb-section-title">📜 Vite Passate</div>';
  if (pastLives.length > 0) {
    for (let i = 0; i < Math.min(10, pastLives.length); i++) {
      const l = pastLives[i];
      const medal = i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.';
      const sc = l.score>=70?'rgba(52,211,153,.9)':l.score>=40?'rgba(250,204,21,.9)':'rgba(248,113,113,.9)';
      html += '<div class="lb-entry'+(i<3?' gold':'')+'"><div class="lb-medal">'+medal+'</div>';
      html += '<div class="lb-info"><div class="lb-title">Giorno '+l.day+' · LV.'+l.level+'</div>';
      html += '<div class="lb-sub">💰€'+Math.round(l.money||0).toLocaleString("it-IT")+' · 👥'+(l.followers||0).toLocaleString("it-IT")+' · 🎯'+(l.missions||0)+'</div></div>';
      html += '<div class="lb-score" style="color:'+sc+'">'+l.score+'</div></div>';
    }
  } else {
    html += '<div style="font-size:12px;color:var(--muted);padding:12px;text-align:center">Muori almeno una volta per sbloccare la classifica!</div>';
  }

  if (pastLives.length > 0) {
    html += '<div class="lb-section-title">🏅 Record</div>';
    const best = pastLives[0];
    const longest = [...pastLives].sort((a,b)=>b.day-a.day)[0];
    const richest = [...pastLives].sort((a,b)=>(b.money||0)-(a.money||0))[0];
    html += '<div class="lb-entry"><div class="lb-medal">⭐</div><div class="lb-info"><div class="lb-title">Miglior score</div></div><div class="lb-score">'+best.score+'</div></div>';
    html += '<div class="lb-entry"><div class="lb-medal">📅</div><div class="lb-info"><div class="lb-title">Più lunga</div></div><div class="lb-score">'+longest.day+'gg</div></div>';
    html += '<div class="lb-entry"><div class="lb-medal">💰</div><div class="lb-info"><div class="lb-title">Più ricca</div></div><div class="lb-score">€'+Math.round((richest.money||0)/1000)+'K</div></div>';
  }
  body.innerHTML = html;
}

function renderWorldLeaderboard(body){
  body.innerHTML = '<div style="text-align:center;padding:30px;color:var(--muted)">Caricamento classifica mondiale...</div>';

  fetchWorldLeaderboard().then(data => {
    _worldLeaderboard = data;
    let html = '';

    // Nickname input + submit
    const savedNick = localStorage.getItem("unaltravita_nickname") || "";
    html += '<div style="padding:10px 0">';
    html += '<div class="lb-section-title">📝 Il tuo Nickname</div>';
    html += '<div style="display:flex;gap:8px;align-items:center">';
    html += '<input type="text" id="lbNickname" class="cf-input" placeholder="Scegli un nickname..." maxlength="20" value="' + savedNick + '" style="flex:1">';
    html += '<button id="lbSubmitBtn" class="cf-submit" type="button" style="padding:8px 16px;font-size:12px;white-space:nowrap">Invia Score 🏆</button>';
    html += '</div></div>';

    // World leaderboard
    html += '<div class="lb-section-title">🌍 Classifica Mondiale (Top 100)</div>';
    if (data && data.length > 0) {
      for (let i = 0; i < data.length; i++) {
        const e = data[i];
        const medal = i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.';
        const sc = e.score>=70?'rgba(52,211,153,.9)':e.score>=40?'rgba(250,204,21,.9)':'rgba(248,113,113,.9)';
        const isMe = savedNick && e.nickname === savedNick;
        html += '<div class="lb-entry'+(i<3?' gold':'')+(isMe?' current':'')+'">';
        html += '<div class="lb-medal">'+medal+'</div>';
        html += '<div class="lb-info"><div class="lb-title">'+e.nickname+'</div>';
        html += '<div class="lb-sub">Giorno '+e.day+' · LV.'+e.level+' · 💰€'+Math.round(e.money||0).toLocaleString("it-IT")+' · 👥'+(e.followers||0).toLocaleString("it-IT")+'</div></div>';
        html += '<div class="lb-score" style="color:'+sc+'">'+e.score+'</div></div>';
      }
    } else {
      html += '<div style="font-size:12px;color:var(--muted);padding:12px;text-align:center">' + (data ? 'Nessun giocatore ancora. Sii il primo!' : 'Classifica non disponibile. Controlla le impostazioni del server.') + '</div>';
    }

    body.innerHTML = html;

    // Submit handler
    const submitBtn = body.querySelector("#lbSubmitBtn");
    const nickInput = body.querySelector("#lbNickname");
    if (submitBtn && nickInput) {
      submitBtn.addEventListener("click", async () => {
        const nick = nickInput.value.trim();
        if (!nick) { nickInput.style.borderColor = "var(--danger)"; return; }
        localStorage.setItem("unaltravita_nickname", nick);
        submitBtn.textContent = "Invio...";
        submitBtn.disabled = true;
        const result = await submitToWorldLeaderboard(nick);
        if (result && result.success) {
          submitBtn.textContent = "✅ Inviato! #" + result.rank;
          setTimeout(() => renderLeaderboardModal("mondiale"), 1500);
        } else {
          submitBtn.textContent = "❌ Errore";
          submitBtn.disabled = false;
        }
      });
    }
  });
}

// ---------- Save / Load (per slot attivo) ----------
function persist(){
  const meta = loadSlotsMeta();
  if (!meta.activeSlotId) return;
  saveSlotData(meta.activeSlotId, { game: {...game, social: {...game.social}, abilities: {...game.abilities}, register: {...game.register}, classmates: [...game.classmates], npcTrust: {...game.npcTrust}, socialProfiles: {...game.socialProfiles}, businesses: [...game.businesses], loans: [...(game.loans||[])], missions: [...(game.missions||[])], completedMissions: [...(game.completedMissions||[])], _missionFlags: {...(game._missionFlags||{})}, vacationData: game.vacationData ? {...game.vacationData} : null, vacationDiary: [...(game.vacationDiary||[])], socialPosts: [...(game.socialPosts||[])], house: game.house, pet: game.pet, vehicle: game.vehicle, gym: game.gym, tutorial: game.tutorial, tutorialDay: game.tutorialDay, bestFriend: game.bestFriend, partner: game.partner, rival: game.rival, avatar: game.avatar ? {...game.avatar} : null, pastLives: [...(game.pastLives||[])]}, history: [...history], lastOptions: [...lastOptions] });
}

function restore(){
  const meta = loadSlotsMeta();
  if (!meta.activeSlotId) return false;

  const data = loadSlotData(meta.activeSlotId);
  if (!data) return false;

  try {
    if (data.game) Object.assign(game, data.game);

    // ripristina chat
    if (Array.isArray(data.history)){
      chatEl.innerHTML = "";
      history.length = 0;
      for (const m of data.history){
        history.push(m);
        addMsg(m.role === "user" ? "user" : "ai", m.content);
      }
    }

    if (Array.isArray(data.lastOptions)) lastOptions = data.lastOptions;
    return true;
  } catch {
    return false;
  }
}

function resetAll(){
  const meta = loadSlotsMeta();
  if (!meta.activeSlotId) return;

  // Elimina solo lo slot attivo
  deleteSlotData(meta.activeSlotId);
  meta.slots = meta.slots.filter(s => s.id !== meta.activeSlotId);

  if (meta.slots.length > 0) {
    meta.activeSlotId = meta.slots[0].id;
  } else {
    meta.activeSlotId = null;
  }
  saveSlotsMeta(meta);
  location.reload();
}

// ---------- Hidden state line parsing ----------
function splitHidden(text){
  const s = String(text||"");

  // Find [[STATE]] anywhere in the text — case insensitive, handles formatting and bracket variations
  // Matches: [[STATE]], [[ STATE ]], [STATE], [[state]], **[[STATE]]**, `[[STATE]]`, etc.
  const match = s.match(/[`*]*\[?\[\s*STATE\s*\]\]?[`*]*/i);
  if (match) {
    const idx = match.index;
    const clean = s.slice(0, idx).trim();
    let stateContent = s.slice(idx + match[0].length)
      .replace(/\r?\n/g, ' ')
      .replace(/`/g, '')
      .replace(/\*/g, '')
      .trim();
    return { clean, stateLine: "[[STATE]] " + stateContent };
  }

  // Fallback: detect bare key=value state patterns (AI forgot [[STATE]] tag but included the data)
  // Look for lines with "clock=HH:MM" which is highly specific to state data
  const kvFallback = s.match(/(?:^|\n)[`* ]*(clock=\d{2}:\d{2}\s*;[\s\S]{20,})$/m);
  if (kvFallback) {
    const idx = kvFallback.index;
    const clean = s.slice(0, idx).trim();
    let stateContent = kvFallback[1]
      .replace(/\r?\n/g, ' ')
      .replace(/`/g, '')
      .replace(/\*/g, '')
      .trim();
    return { clean, stateLine: "[[STATE]] " + stateContent };
  }

  return { clean: s.trim(), stateLine: null };
}

function parseState(line){
  if (!line) return {};
  const raw = line.replace(/^[`*]*\[\[STATE\]\][`*]*\s*/i, "").trim();
  // Split by semicolons
  let parts = raw.split(";").map(s=>s.trim()).filter(Boolean);
  // If we got very few parts but the string is long, the AI may have used a different separator
  if (parts.length <= 2 && raw.length > 40) {
    parts = raw.split(/[;\n|]/).map(s=>s.trim()).filter(Boolean);
  }
  const kv = {};
  for (const p of parts){
    const i = p.indexOf("=");
    if (i === -1) continue;
    kv[p.slice(0,i).trim()] = p.slice(i+1).trim();
  }
  return kv;
}

// ---------- Client-side auto-decay for hunger/thirst ----------
// When the AI advances the clock but forgets to update hunger/thirst,
// estimate the decay client-side to keep the stats panel accurate.
function autoDecayHungerThirst(prevClock, newClock, decayHunger, decayThirst) {
  if (!prevClock || !newClock) return;
  const prevMins = hhmmToMinutes(prevClock);
  const newMins = hhmmToMinutes(newClock);
  if (prevMins == null || newMins == null) return;

  let elapsed = newMins - prevMins;
  if (elapsed < 0) elapsed += 24 * 60; // wrapped around midnight
  if (elapsed <= 0 || elapsed > 900) return; // sanity: max 15 hours

  const hours = elapsed / 60;

  if (decayHunger) {
    // -10 per 2 hours = -5 per hour
    const hungerDecay = Math.round(hours * 5);
    if (hungerDecay > 0) {
      game.hunger = Math.max(0, (game.hunger ?? 100) - hungerDecay);
    }
  }
  if (decayThirst) {
    // -15 per 2 hours = -7.5 per hour
    const thirstDecay = Math.round(hours * 7.5);
    if (thirstDecay > 0) {
      game.thirst = Math.max(0, (game.thirst ?? 100) - thirstDecay);
    }
  }
}

function applyState(kv){
  if (kv.clock && /^\d{2}:\d{2}$/.test(kv.clock)) {
    const newMins = hhmmToMinutes(kv.clock);
    const oldMins = hhmmToMinutes(game.clock);
    if (newMins != null && oldMins != null) {
      let diff = newMins - oldMins;
      if (diff < 0) diff += 1440; // crossed midnight
      // Validate: clock can't jump more than 16 hours in one turn (max sleep + travel)
      if (diff <= 960) {
        game.clock = kv.clock;
      }
      // else: ignore invalid clock jump, keep old clock
    } else {
      game.clock = kv.clock;
    }
  }
  if (kv.day && /^\d+$/.test(kv.day)) game.day = Number(kv.day);
  if (kv.weekdayIndex && /^\d+$/.test(kv.weekdayIndex)) game.weekdayIndex = Number(kv.weekdayIndex);

  if (kv.moneyActive) game.moneyActive = kv.moneyActive.toLowerCase()==="true";
  if (kv.socialActive) game.socialActive = kv.socialActive.toLowerCase()==="true";

  if (kv.money){
    let delta = Number(kv.money.replace(",","."));
    if (Number.isFinite(delta) && delta !== 0){
      // Anti-duplication: if same exact delta as last turn, skip it
      if (_lastMoneyDelta !== null && _lastMoneyDelta === delta) {
        // Skip — likely AI repeated the same delta
      } else {
        // Anti-exploit: cap money gains at reasonable amounts
        if (delta > 0) {
          // Max gain per turn: €50K base, or 20% of current money, whichever is higher, capped at €500K
          const currentM = Number(game.money||0);
          const maxGain = Math.min(500000, Math.max(50000, currentM * 0.2));
          if (delta > maxGain) delta = maxGain;
        }
        game.moneyActive = true;
        game.money = Number(game.money||0) + delta;
      }
      _lastMoneyDelta = delta;
    } else {
      _lastMoneyDelta = null;
    }
  } else {
    _lastMoneyDelta = null;
  }

  if (kv.parentsTrust){
    const d = Number(kv.parentsTrust.replace(",","."));
    if (Number.isFinite(d) && d !== 0) game.parentsTrust = Math.max(0, Math.min(100, (game.parentsTrust ?? 60) + d));
  }
  if (kv.reputation){
    const d = Number(kv.reputation.replace(",","."));
    if (Number.isFinite(d) && d !== 0) game.reputation = Math.max(0, Math.min(100, (game.reputation ?? 50) + d));
  }

  // Health, hunger, thirst
  if (kv.health){
    const d = Number(kv.health.replace(",","."));
    if (Number.isFinite(d) && d !== 0) game.health = Math.max(0, Math.min(100, (game.health ?? 100) + d));
  }
  if (kv.hunger){
    const d = Number(kv.hunger.replace(",","."));
    if (Number.isFinite(d)) game.hunger = Math.max(0, Math.min(100, (game.hunger ?? 100) + d));
  }
  if (kv.thirst){
    const d = Number(kv.thirst.replace(",","."));
    if (Number.isFinite(d)) game.thirst = Math.max(0, Math.min(100, (game.thirst ?? 100) + d));
  }

  // Wanted level (absolute value, not delta)
  if (kv.wantedLevel){
    const n = Number(kv.wantedLevel);
    if (Number.isFinite(n)) game.wantedLevel = Math.max(0, Math.min(5, n));
  }

  // Prison
  if (kv.inPrison) game.inPrison = kv.inPrison.toLowerCase()==="true";
  if (kv.prisonUntilDay){
    const n = Number(kv.prisonUntilDay);
    if (Number.isFinite(n)) game.prisonUntilDay = n;
  }

  // Alive
  if (kv.alive) game.alive = kv.alive.toLowerCase()!=="false";

  // Parents money (hidden from player, delta-based)
  if (kv.parentsMoney){
    const d = Number(kv.parentsMoney.replace(",","."));
    if (Number.isFinite(d)) game.parentsMoney = Math.max(0, (game.parentsMoney ?? 100000) + d);
  }

  // Last meal/drink tracking
  if (kv.lastMealTime && /^\d{2}:\d{2}$/.test(kv.lastMealTime)) game.lastMealTime = kv.lastMealTime;
  if (kv.lastMealDay){
    const n = Number(kv.lastMealDay);
    if (Number.isFinite(n)) game.lastMealDay = n;
  }
  if (kv.lastDrinkTime && /^\d{2}:\d{2}$/.test(kv.lastDrinkTime)) game.lastDrinkTime = kv.lastDrinkTime;
  if (kv.lastDrinkDay){
    const n = Number(kv.lastDrinkDay);
    if (Number.isFinite(n)) game.lastDrinkDay = n;
  }

  // NPC trust
  if (kv.npcTrust){
    const items = kv.npcTrust.split(",").map(s=>s.trim()).filter(Boolean);
    for (const it of items){
      const [npc, val] = it.split(":").map(x=>x.trim());
      if (!npc || !val) continue;
      const d = Number(val.replace(",","."));
      if (Number.isFinite(d)){
        const current = Number(game.npcTrust[npc] || 50);
        game.npcTrust[npc] = Math.max(0, Math.min(100, current + d));
      }
    }
  }

  if (kv.abilities){
    const abStr = kv.abilities.trim();
    // Anti-duplication: if exact same abilities string as last turn, skip
    if (_lastAbilitiesDelta !== null && _lastAbilitiesDelta === abStr) {
      // Skip — likely AI repeated the same abilities delta
    } else {
      const items = abStr.split(",").map(s=>s.trim()).filter(Boolean);
      for (const it of items){
        // Try colon delimiter first: "Abilita:+0.50"
        let parts = it.split(":").map(x=>x.trim());
        let ab = parts.length >= 2 ? parts.slice(0,-1).join(":").trim() : null;
        let val = parts.length >= 2 ? parts[parts.length-1].trim() : null;
        // Fallback: try space delimiter "Abilita +0.50"
        if (!ab || !val) {
          const m = it.match(/^(.+?)\s+([+-]?\d+[.,]?\d*)$/);
          if (m) { ab = m[1].trim(); val = m[2].trim(); }
        }
        if (!ab || !val) continue;
        const n = Number(val.replace(",","."));
        if (Number.isFinite(n)) abilityAdd(ab, n);
      }
    }
    _lastAbilitiesDelta = abStr;
  } else {
    _lastAbilitiesDelta = null;
  }

  if (kv.social){
    game.socialActive = true;
    const items = kv.social.trim().split(",").map(s=>s.trim()).filter(Boolean);
    for (const it of items){
      let [ch, val] = it.split(":").map(x=>x.trim());
      if (!ch || !val) continue;
      ch = normalizeChannel(ch);
      if (!(ch in game.social)) game.social[ch] = 0;
      let n = Number(val.replace(",","."));
      if (!Number.isFinite(n) || n === 0) continue;
      // Anti-exploit: cap follower gains based on current count
      if (n > 0) {
        const current = game.social[ch] || 0;
        const totalF = followersTotal();
        // Max gain per turn: 10% of current followers + 200 base, capped at 50K
        const maxGain = Math.min(50000, Math.max(200, Math.round(totalF * 0.1 + 200)));
        if (n > maxGain) n = maxGain;
      }
      game.social[ch] = Math.max(0, (game.social[ch]||0) + n);
    }
  }

  if (kv.registerHomework){
    // Format: Materia:Descrizione or just text
    const parts = kv.registerHomework.split(":").map(s=>s.trim());
    if (parts.length >= 2){
      game.register.homework.unshift({ day: game.day, subject: parts[0], text: parts.slice(1).join(":") });
    } else {
      game.register.homework.unshift({ day: game.day, text: kv.registerHomework });
    }
    if (game.register.homework.length > 50) game.register.homework.pop();
  }
  if (kv.registerGrade){
    // Format: Materia:Voto:Descrizione or just text
    const parts = kv.registerGrade.split(":").map(s=>s.trim());
    if (parts.length >= 2){
      const grade = Number(parts[1]);
      game.register.grades.unshift({ day: game.day, subject: parts[0], grade: Number.isFinite(grade) ? grade : null, desc: parts.slice(2).join(":") || parts[1] });
      // Mission flags for grades
      if (!game._missionFlags) game._missionFlags = {};
      if (Number.isFinite(grade)){
        if (grade >= 6) game._missionFlags.got6 = true;
        if (grade >= 7) { game._missionFlags.got7 = true; game._missionFlags.goodGrades = (game._missionFlags.goodGrades||0) + 1; }
        if (grade >= 8) game._missionFlags.goodGrade = true;
        if (grade >= 9) game._missionFlags.got9 = true;
        if (grade >= 10) game._missionFlags.got10 = true;
        if (grade < 6) game._missionFlags.failedGrades = (game._missionFlags.failedGrades||0) + 1;
      }
    } else {
      game.register.grades.unshift({ day: game.day, text: kv.registerGrade });
    }
    if (game.register.grades.length > 50) game.register.grades.pop();
  }
  if (kv.registerNote){
    game.register.notes.unshift({ day: game.day, text: kv.registerNote });
    if (game.register.notes.length > 50) game.register.notes.pop();
  }

  // Relationships
  if (kv.bestFriend && kv.bestFriend.trim()) game.bestFriend = kv.bestFriend.trim();
  if (kv.partner && kv.partner.trim()) game.partner = kv.partner.trim();
  if (kv.rival && kv.rival.trim()) game.rival = kv.rival.trim();

  // Social channel profiles: socialProfile=Platform|Name|Desc|Category|Emoji
  if (kv.socialProfile){
    const parts = kv.socialProfile.split("|").map(s=>s.trim());
    if (parts.length >= 4){
      const [rawPlatform, name, desc, category, emoji] = parts;
      const platform = normalizeChannel(rawPlatform);
      if (platform && name){
        if (!game.socialProfiles) game.socialProfiles = {};
        game.socialProfiles[platform] = {
          name: name,
          desc: desc || "",
          category: category || "",
          avatar: emoji || "📱"
        };
        game.socialActive = true;
        if (!(platform in game.social)) game.social[platform] = 0;
      }
    }
  }

  // Social post: socialPost=Platform|Title|Desc|Likes|Comments|Views
  if (kv.socialPost){
    const parts = kv.socialPost.split("|").map(s=>s.trim());
    if (parts.length >= 3){
      if (!game.socialPosts) game.socialPosts = [];
      const platform = normalizeChannel(parts[0]) || "TikTok";
      game.socialPosts.unshift({
        platform: platform,
        title: parts[1] || "Post",
        desc: parts[2] || "",
        likes: Number(parts[3]) || 0,
        comments: Number(parts[4]) || 0,
        views: Number(parts[5]) || 0,
        day: game.day
      });
      if (game.socialPosts.length > 50) game.socialPosts.pop();
    }
  }

  // Business: bizAdd=Name|Type|Cost|Desc|Emoji
  if (kv.bizAdd){
    const parts = kv.bizAdd.split("|").map(s=>s.trim());
    if (parts.length >= 3){
      const [name, type, cost, desc, emoji] = parts;
      if (name && type){
        if (!game.businesses) game.businesses = [];
        // Don't add duplicates
        const exists = game.businesses.find(b => b.name.toLowerCase() === name.toLowerCase());
        if (!exists){
          game.businesses.push({
            id: "b" + Date.now().toString(36),
            name: name,
            type: type || "",
            investment: Number(cost) || 0,
            revenue: 0,
            expenses: 0,
            desc: desc || "",
            emoji: emoji || "🏪",
            dayOpened: game.day
          });
          game.moneyActive = true;
        }
      }
    }
  }

  // Business update: bizUpdate=Name|revenue:+X|expenses:+X
  if (kv.bizUpdate){
    const parts = kv.bizUpdate.split("|").map(s=>s.trim());
    if (parts.length >= 2 && game.businesses){
      const name = parts[0];
      const biz = game.businesses.find(b => b.name.toLowerCase() === name.toLowerCase());
      if (biz){
        for (let i = 1; i < parts.length; i++){
          const m = parts[i].match(/^(revenue|expenses):\s*([+-]?\d+[.,]?\d*)$/);
          if (m){
            const field = m[1];
            const val = Number(m[2].replace(",","."));
            if (Number.isFinite(val)){
              biz[field] = Math.max(0, (biz[field] || 0) + val);
            }
          }
        }
      }
    }
  }

  // Business remove: bizRemove=Name
  if (kv.bizRemove && game.businesses){
    const name = kv.bizRemove.trim();
    game.businesses = game.businesses.filter(b => b.name.toLowerCase() !== name.toLowerCase());
  }

  // Loans: loan=+AMOUNT (new loan) or loan=-AMOUNT (repayment)
  if (kv.loan){
    const d = Number(kv.loan.replace(",","."));
    if (Number.isFinite(d) && d !== 0){
      if (!game.loans) game.loans = [];
      if (d > 0){
        // New loan
        game.loans.push({
          amount: d,
          toRepay: Math.round(d * 1.3),
          repaid: 0,
          dayTaken: game.day,
          deadline: game.day + 30
        });
      } else {
        // Repayment — apply to oldest unpaid loan
        let remaining = Math.abs(d);
        for (const loan of game.loans){
          if (loan.repaid >= loan.toRepay) continue;
          const owed = loan.toRepay - loan.repaid;
          const payment = Math.min(remaining, owed);
          loan.repaid += payment;
          remaining -= payment;
          if (remaining <= 0) break;
        }
        // Remove fully repaid loans
        game.loans = game.loans.filter(l => l.repaid < l.toRepay);
      }
    }
  }
  // Ensure social state is consistent after any update
  ensureSocialSync();
}

// ---------- Options parsing (1..5) ----------
function extractOptionsFromText(text){
  const lines = String(text||"").split(/\r?\n/);
  const idx = lines.findIndex(l => l.trim().toUpperCase() === "OPZIONI:");
  if (idx === -1) return null;
  const opts = [];
  for (let i = idx+1; i < lines.length; i++){
    const m = lines[i].match(/^\s*([1-5])\)\s*(.+)\s*$/);
    if (m) opts[Number(m[1])-1] = m[2].trim();
  }
  if (opts.filter(Boolean).length >= 5) return opts;
  return null;
}

function normalizeUserInput(raw){
  const t = raw.trim();
  if (/^[1-5]$/.test(t) && lastOptions[Number(t)-1]){
    const optText = lastOptions[Number(t)-1];
    return `[Ho scelto l'opzione ${t}] ${optText}`;
  }
  // @ = aggiornamento forzato scheda personaggio
  if (t === "@") {
    const followers = followersTotal();
    const channelList = Object.entries(game.social||{}).filter(([,v])=>v>0).map(([ch,v])=>ch+": "+v.toLocaleString("it-IT")).join(", ");
    return "@ — Aggiorna la scheda personaggio con TUTTI i valori correnti. Nella riga [[STATE]] includi OBBLIGATORIAMENTE ogni campo: clock, day, weekdayIndex, health, hunger, thirst, reputation, parentsTrust, wantedLevel, alive, moneyActive, socialActive, e se socialActive=true includi i follower di ogni canale (stato attuale: " + channelList + "; totale follower: " + followers.toLocaleString("it-IT") + "). Poi fai un recap narrativo di tutte le abilita, i follower per canale, soldi (€" + Number(game.money||0).toFixed(2) + "), e lo stato generale del personaggio.";
  }
  return raw;
}

// ---------- Death overlay ----------
function showDeathOverlay(){
  const overlay = document.getElementById("deathOverlay");
  if (overlay) overlay.classList.add("visible");
  // Hide recap initially
  const recap = document.getElementById("deathRecap");
  if (recap) recap.style.display = "none";
  // Disable input
  const formEl = document.getElementById("form");
  if (formEl) {
    const textarea = formEl.querySelector("textarea");
    const btn = formEl.querySelector("button");
    if (textarea) textarea.disabled = true;
    if (btn) btn.disabled = true;
  }
}

function renderDeathRecap(){
  const el = document.getElementById("deathRecap");
  if (!el) return;

  const abilities = Object.entries(game.abilities || {}).sort((a,b) => b[1] - a[1]);
  const totalPts = abilities.reduce((a,[,v]) => a + v, 0);
  const topAbilities = abilities.slice(0, 10);
  const followers = followersTotal();
  const channels = Object.keys(game.socialProfiles || {}).length;
  const businesses = (game.businesses || []).length;
  const completedM = (game.completedMissions || []).length;
  const totalM = Object.values(MISSION_CATEGORIES).reduce((a,b) => a + b.length, 0);
  const posts = (game.socialPosts || []).length;
  const grades = (game.register?.grades || []);
  const avgGrade = grades.length > 0 ? (grades.reduce((a,g) => a + (g.grade || 0), 0) / grades.filter(g => g.grade).length).toFixed(1) : "N/A";
  const friends = Object.values(game.npcTrust || {}).filter(v => v >= 70).length;
  const enemies = Object.values(game.npcTrust || {}).filter(v => v <= 15).length;
  const vacations = (game.vacationDiary || []).length;

  // Calculate life score (0-100)
  const lifeScore = Math.min(100, Math.round(
    (game.day || 1) * 0.05 +
    (game.level || 1) * 0.3 +
    Math.min(20, completedM * 0.2) +
    Math.min(15, totalPts * 0.02) +
    Math.min(10, followers * 0.0001) +
    Math.min(10, Number(game.money || 0) * 0.0001) +
    Math.min(5, businesses * 2) +
    Math.min(5, friends * 1) +
    Math.min(5, vacations * 1.5) +
    Math.min(5, channels * 1.5)
  ));
  game.lifeScore = lifeScore;

  // Save to past lives
  if (!game.pastLives) game.pastLives = [];
  const alreadySaved = game.pastLives.some(l => l.day === game.day && l.level === game.level);
  if (!alreadySaved) {
    game.pastLives.push({ score: lifeScore, day: game.day, level: game.level || 1, money: Number(game.money||0), followers: followers, missions: completedM });
    persist();
  }

  let html = '';

  // Life score header
  const scoreColor = lifeScore >= 70 ? 'rgba(52,211,153,.9)' : lifeScore >= 40 ? 'rgba(250,204,21,.9)' : 'rgba(248,113,113,.9)';
  const scoreLabel = lifeScore >= 80 ? 'Vita Leggendaria' : lifeScore >= 60 ? 'Bella Vita' : lifeScore >= 40 ? 'Vita Decente' : lifeScore >= 20 ? 'Vita Dura' : 'Vita Breve';
  html += '<div style="text-align:center;padding:12px;margin-bottom:8px;border-radius:14px;background:rgba(255,255,255,.03);border:2px solid ' + scoreColor + '">';
  html += '<div style="font-size:36px;font-weight:900;color:' + scoreColor + '">' + lifeScore + '/100</div>';
  html += '<div style="font-size:14px;font-weight:700;color:' + scoreColor + '">' + scoreLabel + '</div>';
  html += '</div>';

  // Header stats
  html += '<div class="death-recap-section">';
  html += '<h3>📊 Statistiche Generali</h3>';
  html += '<div class="death-recap-row"><span>Giorni vissuti</span><b>' + (game.day || 1) + '</b></div>';
  html += '<div class="death-recap-row"><span>⭐ Livello</span><b>' + (game.level || 1) + '</b></div>';
  html += '<div class="death-recap-row"><span>✨ XP Totali</span><b>' + (game.xp || 0).toLocaleString("it-IT") + '</b></div>';
  html += '<div class="death-recap-row"><span>💰 Soldi rimasti</span><b>€' + Number(game.money || 0).toLocaleString("it-IT") + '</b></div>';
  html += '<div class="death-recap-row"><span>👥 Follower totali</span><b>' + followers.toLocaleString("it-IT") + '</b></div>';
  html += '<div class="death-recap-row"><span>📱 Canali aperti</span><b>' + channels + '</b></div>';
  html += '<div class="death-recap-row"><span>📝 Post pubblicati</span><b>' + posts + '</b></div>';
  html += '<div class="death-recap-row"><span>🏪 Attività</span><b>' + businesses + '</b></div>';
  html += '<div class="death-recap-row"><span>🎯 Missioni completate</span><b>' + completedM + '/' + totalM + '</b></div>';
  const mPct = totalM > 0 ? Math.round(completedM / totalM * 100) : 0;
  html += '<div class="death-recap-bar"><div class="death-recap-bar-fill" style="width:' + mPct + '%;background:linear-gradient(90deg,rgba(139,92,246,.8),rgba(52,211,153,.8))"></div></div>';
  html += '</div>';

  // Fame & reputation
  const fameLabels = ["Sconosciuto","Qualcuno ti nota","Ti riconoscono","Famoso","Star","Leggenda"];
  html += '<div class="death-recap-section">';
  html += '<h3>🌟 Fama & Reputazione</h3>';
  html += '<div class="death-recap-row"><span>Fama</span><b>' + (fameLabels[game.fame] || "Sconosciuto") + '</b></div>';
  html += '<div class="death-recap-row"><span>Reputazione</span><b>' + (game.reputation || 0) + '/100</b></div>';
  html += '<div class="death-recap-row"><span>Fiducia genitori</span><b>' + (game.parentsTrust || 0) + '/100</b></div>';
  html += '<div class="death-recap-row"><span>🚔 Livello ricercato max</span><b>' + (game.wantedLevel || 0) + '/5</b></div>';
  html += '</div>';

  // Abilities
  html += '<div class="death-recap-section">';
  html += '<h3>🧠 Abilità (' + abilities.length + ' totali, ' + totalPts.toFixed(1) + ' punti)</h3>';
  if (topAbilities.length > 0) {
    html += '<div style="display:flex;flex-wrap:wrap;gap:2px">';
    for (const [name, pts] of topAbilities) {
      html += '<span class="death-recap-ability">' + name + ' <b>' + pts.toFixed(1) + '</b></span>';
    }
    if (abilities.length > 10) html += '<span class="death-recap-ability" style="opacity:.5">+' + (abilities.length - 10) + ' altre</span>';
    html += '</div>';
  } else {
    html += '<div style="font-size:11px;color:rgba(255,255,255,.4)">Nessuna abilità sviluppata</div>';
  }
  html += '</div>';

  // Social life
  html += '<div class="death-recap-section">';
  html += '<h3>🤝 Vita Sociale</h3>';
  html += '<div class="death-recap-row"><span>Amici (fiducia 70+)</span><b>' + friends + '</b></div>';
  html += '<div class="death-recap-row"><span>Nemici (fiducia <15)</span><b>' + enemies + '</b></div>';
  html += '<div class="death-recap-row"><span>📚 Voti a scuola</span><b>' + grades.length + ' (media: ' + avgGrade + ')</b></div>';
  html += '<div class="death-recap-row"><span>🏖️ Vacanze fatte</span><b>' + vacations + '</b></div>';
  if (game.house) html += '<div class="death-recap-row"><span>🏠 Casa</span><b>' + game.house.emoji + ' ' + game.house.name + '</b></div>';
  if (game.pet) html += '<div class="death-recap-row"><span>🐾 Animale</span><b>' + game.pet.emoji + ' ' + game.pet.name + '</b></div>';
  if (game.vehicle) html += '<div class="death-recap-row"><span>🚗 Veicolo</span><b>' + game.vehicle.emoji + ' ' + game.vehicle.name + '</b></div>';
  html += '</div>';

  // Top completed missions
  const recentMissions = (game.completedMissions || []).slice(-5).reverse();
  if (recentMissions.length > 0) {
    html += '<div class="death-recap-section">';
    html += '<h3>🏆 Ultime Missioni Completate</h3>';
    for (const m of recentMissions) {
      html += '<div class="death-recap-row"><span>✅ ' + m.text + '</span><b>+' + m.xpReward + ' XP</b></div>';
    }
    html += '</div>';
  }

  // Past lives leaderboard
  const pastLives = (game.pastLives || []).sort((a,b) => b.score - a.score);
  if (pastLives.length > 1) {
    html += '<div class="death-recap-section">';
    html += '<h3>📜 Classifica Vite Passate</h3>';
    for (let i = 0; i < Math.min(5, pastLives.length); i++) {
      const l = pastLives[i];
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '  ' + (i+1) + '.';
      const isCurrent = l.day === game.day && l.level === (game.level||1);
      html += '<div class="death-recap-row" style="' + (isCurrent ? 'background:rgba(139,92,246,.1);border-radius:8px;padding:4px 8px;margin:-2px -8px' : '') + '">';
      html += '<span>' + medal + ' Giorno ' + l.day + ' · LV.' + l.level + ' · €' + Math.round(l.money||0).toLocaleString("it-IT") + '</span>';
      html += '<b style="color:' + (l.score >= 70 ? 'rgba(52,211,153,.9)' : l.score >= 40 ? 'rgba(250,204,21,.9)' : 'rgba(248,113,113,.9)') + '">' + l.score + '/100</b>';
      html += '</div>';
    }
    html += '</div>';
  }

  el.innerHTML = html;
  el.style.display = "block";
}

function hideDeathOverlay(){
  const overlay = document.getElementById("deathOverlay");
  if (overlay) overlay.classList.remove("visible");
  const formEl = document.getElementById("form");
  if (formEl) {
    const textarea = formEl.querySelector("textarea");
    const btn = formEl.querySelector("button");
    if (textarea) textarea.disabled = false;
    if (btn) btn.disabled = false;
  }
}

function checkDeath(){
  if (game.alive === false || game.health <= 0) {
    game.alive = false;
    showDeathOverlay();
    return true;
  }
  return false;
}

// ---------- AI call ----------
async function callAI(messages){
  const res = await fetch("/functions/chat",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ messages })
  });
  let data = {};
  try{ data = await res.json(); }catch{}
  if (!res.ok) throw new Error(data?.error || ("HTTP " + res.status));
  return String(data.reply || "Nessuna risposta");
}

// ---------- Modal System ----------
function showModal(id){
  const el = document.getElementById(id);
  if (el) el.classList.add("visible");
}
function hideModal(id){
  const el = document.getElementById(id);
  if (el) el.classList.remove("visible");
}

// Auto-refresh modals if they are open
function refreshOpenModals(){
  const sm = document.getElementById("socialModal");
  if (sm && sm.classList.contains("visible")) renderSocialModal();
  const bm = document.getElementById("bizModal");
  if (bm && bm.classList.contains("visible")) renderBizModal();
  const mm = document.getElementById("missionsModal");
  if (mm && mm.classList.contains("visible")) renderMissionsModal(_currentMissionCat);
  const dm = document.getElementById("diaryModal");
  if (dm && dm.classList.contains("visible")) renderVacationDiary();
  const rm = document.getElementById("registerModal");
  if (rm && rm.classList.contains("visible")) renderRegisterModal(_currentRegTab);
  const lbm = document.getElementById("leaderboardModal");
  if (lbm && lbm.classList.contains("visible")) renderLeaderboardModal();
}

let _currentMissionCat = null;
function renderMissionsModal(activeCat){
  const tabs = document.getElementById("missionsCatTabs");
  const body = document.getElementById("missionsModalBody");
  if (!tabs || !body) return;

  const completedSet = new Set((game.completedMissions||[]).map(m => m.text));
  const activeSet = new Set((game.missions||[]).map(m => m.text));
  const cats = Object.keys(MISSION_CATEGORIES);
  if (!activeCat || !MISSION_CATEGORIES[activeCat]) activeCat = cats[0];
  _currentMissionCat = activeCat;

  // Render tabs
  let tabsHtml = '';
  for (const cat of cats){
    const missions = MISSION_CATEGORIES[cat];
    const done = missions.filter(m => completedSet.has(m.text)).length;
    const isActive = cat === activeCat;
    tabsHtml += '<button class="mission-tab' + (isActive?' active':'') + '" data-cat="' + cat + '">' + cat.split(' ')[0] + '<span class="tab-count">' + done + '/' + missions.length + '</span></button>';
  }
  tabs.innerHTML = tabsHtml;

  // Tab click handlers
  tabs.querySelectorAll('.mission-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      renderMissionsModal(btn.getAttribute('data-cat'));
    });
  });

  // Render missions for active category
  const missions = MISSION_CATEGORIES[activeCat] || [];
  const totalDone = (game.completedMissions||[]).length;
  const totalAll = Object.values(MISSION_CATEGORIES).reduce((a,b) => a + b.length, 0);

  let html = '<div class="missions-summary"><b>' + totalDone + '</b>/' + totalAll + ' completate · XP totali da missioni: <b>' + (game.completedMissions||[]).reduce((a,m) => a + (m.xpReward||0), 0) + '</b></div>';

  // Show completed first at bottom
  const active = missions.filter(m => !completedSet.has(m.text));
  const completed = missions.filter(m => completedSet.has(m.text));

  for (const m of active){
    html += '<div class="mission-item"><span class="mi-icon">⬜</span><span class="mi-text">' + m.text + '</span><span class="mi-xp">+' + m.xpReward + ' XP</span></div>';
  }
  for (const m of completed){
    html += '<div class="mission-item completed"><span class="mi-icon">✅</span><span class="mi-text">' + m.text + '</span><span class="mi-xp">✓ ' + m.xpReward + ' XP</span></div>';
  }

  if (missions.length === 0) html += '<div class="modal-empty">Nessuna missione in questa categoria</div>';

  body.innerHTML = html;
}

function renderSocialModal(){
  const body = document.getElementById("socialModalBody");
  if (!body) return;

  const profiles = game.socialProfiles || {};
  const posts = game.socialPosts || [];

  // Merge all known channels with normalized keys
  const channelMap = {};
  for (const [ch, v] of Object.entries(game.social || {})){
    const norm = normalizeChannel(ch);
    if (!channelMap[norm]) channelMap[norm] = { followers: 0, profile: null, posts: [] };
    channelMap[norm].followers += v;
  }
  for (const [ch, prof] of Object.entries(profiles)){
    const norm = normalizeChannel(ch);
    if (!channelMap[norm]) channelMap[norm] = { followers: 0, profile: null, posts: [] };
    channelMap[norm].profile = prof;
  }
  for (const p of posts){
    const norm = normalizeChannel(p.platform);
    if (channelMap[norm]) channelMap[norm].posts.push(p);
  }

  const activeChannels = Object.entries(channelMap).filter(([, d]) => d.followers > 0 || d.profile);

  if (activeChannels.length === 0){
    body.innerHTML = '<div class="modal-empty">Nessun canale aperto.<br>Scrivi <b>"apro un canale su TikTok"</b> per iniziare!</div>';
    return;
  }

  let html = '';
  let idx = 0;
  for (const [ch, data] of activeChannels){
    const profile = data.profile || {};
    const followers = data.followers;
    const channelPosts = data.posts;

    html += '<div class="biz-card" id="socialCard' + idx + '" style="border-color:rgba(52,211,153,.2)">';
    html += '<div class="biz-card-main" data-toggle-social="' + idx + '">';
    html += '<div class="channel-avatar">' + (profile.avatar || "\ud83d\udcf1") + '</div>';
    html += '<div class="biz-info">';
    html += '<div class="biz-type" style="color:var(--ok)">' + ch + '</div>';
    html += '<div class="biz-name">' + (profile.name || ch) + '</div>';
    if (profile.desc) html += '<div class="biz-desc">' + profile.desc + '</div>';
    html += '<div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap">';
    html += '<span class="channel-stat">\ud83d\udc65 ' + followers.toLocaleString("it-IT") + '</span>';
    if (profile.category) html += '<span class="channel-category">' + profile.category + '</span>';
    html += '<span class="channel-stat">\ud83d\udcdd ' + channelPosts.length + ' post</span>';
    html += '</div></div>';
    html += '<span class="biz-expand-icon">\u25bc</span></div>';

    html += '<div class="biz-details">';
    if (channelPosts.length === 0){
      html += '<div style="font-size:11px;color:var(--muted);padding:4px 0">Nessun post ancora.</div>';
    } else {
      for (const p of channelPosts.slice(0, 15)){
        html += '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-bottom:1px solid rgba(30,45,80,.2)">';
        html += '<div style="flex:1;min-width:0">';
        html += '<div style="font-size:12px;font-weight:800;color:var(--text)">' + p.title + '</div>';
        if (p.desc) html += '<div style="font-size:10px;color:var(--muted);margin-top:1px">' + p.desc + '</div>';
        html += '</div>';
        html += '<div style="display:flex;gap:6px;flex-shrink:0;font-size:10px;color:var(--muted)">';
        html += '<span>\ud83d\udc41\ufe0f' + (p.views||0).toLocaleString("it-IT") + '</span>';
        html += '<span>\u2764\ufe0f' + (p.likes||0).toLocaleString("it-IT") + '</span>';
        html += '<span>\ud83d\udcac' + (p.comments||0) + '</span>';
        html += '</div></div>';
      }
    }
    html += '</div></div>';
    idx++;
  }

  body.innerHTML = html;
  body.querySelectorAll("[data-toggle-social]").forEach(el => {
    el.addEventListener("click", () => {
      const i = el.getAttribute("data-toggle-social");
      const card = document.getElementById("socialCard" + i);
      if (card) card.classList.toggle("expanded");
    });
  });
}

function renderBizModal(){
  const body = document.getElementById("bizModalBody");
  if (!body) return;

  const businesses = game.businesses || [];
  const loans = game.loans || [];
  const currentMoney = Number(game.money||0);

  // Summary always shown
  let totalRevenue = 0, totalExpenses = 0;
  for (const b of businesses){ totalRevenue += b.revenue||0; totalExpenses += b.expenses||0; }
  const profit = totalRevenue - totalExpenses;
  let totalDebt = 0;
  for (const l of loans) totalDebt += (l.toRepay - (l.repaid||0));

  let html = `<div class="modal-summary">
    <div class="modal-summary-item"><span class="modal-summary-label">Saldo</span><span class="modal-summary-value">€${currentMoney.toFixed(2)}</span></div>
    ${businesses.length > 0 ? `<div class="modal-summary-item"><span class="modal-summary-label">Attività</span><span class="modal-summary-value">${businesses.length}</span></div>
    <div class="modal-summary-item"><span class="modal-summary-label">Profitto</span><span class="modal-summary-value ${profit>=0?'positive':'negative'}">€${profit.toFixed(2)}</span></div>` : ''}
    ${totalDebt > 0 ? `<div class="modal-summary-item"><span class="modal-summary-label">Debito</span><span class="modal-summary-value negative">€${totalDebt.toLocaleString("it-IT")}</span></div>` : ''}
  </div>`;

  // Businesses
  if (businesses.length > 0){
    html += `<div style="font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;padding:4px 0 2px">Attività (${businesses.length})</div>`;
    for (let i = 0; i < businesses.length; i++){
      const b = businesses[i];
      const bizProfit = (b.revenue||0) - (b.expenses||0);
      html += `<div class="biz-card" id="bizCard${i}">`;
      html += `<div class="biz-card-main" data-toggle-biz="${i}">`;
      html += `<div class="biz-avatar">${b.emoji||"🏪"}</div>`;
      html += `<div class="biz-info">`;
      html += `<div class="biz-type">${b.type||"Attività"}</div>`;
      html += `<div class="biz-name">${b.name}</div>`;
      if (b.desc) html += `<div class="biz-desc">${b.desc}</div>`;
      html += `</div>`;
      html += `<span class="biz-expand-icon">▼</span>`;
      html += `</div>`;
      html += `<div class="biz-details">`;
      html += `<div class="biz-stats-grid">`;
      html += `<div class="biz-stat-box"><span class="biz-stat-label">Investimento</span><span class="biz-stat-value neutral">€${(b.investment||0).toLocaleString("it-IT")}</span></div>`;
      html += `<div class="biz-stat-box"><span class="biz-stat-label">Fatturato</span><span class="biz-stat-value positive">€${(b.revenue||0).toLocaleString("it-IT")}</span></div>`;
      html += `<div class="biz-stat-box"><span class="biz-stat-label">Spese</span><span class="biz-stat-value negative">€${(b.expenses||0).toLocaleString("it-IT")}</span></div>`;
      html += `<div class="biz-stat-box"><span class="biz-stat-label">Profitto</span><span class="biz-stat-value ${bizProfit>=0?'positive':'negative'}">€${bizProfit.toLocaleString("it-IT")}</span></div>`;
      html += `</div>`;
      if (b.dayOpened) html += `<div style="margin-top:8px;font-size:11px;color:var(--muted)">Aperta il giorno ${b.dayOpened}</div>`;
      html += `</div></div>`;
    }
  } else {
    html += `<div class="modal-empty">Nessuna attività commerciale.<br>Investi i tuoi soldi per aprire un business!</div>`;
  }

  // Loans
  if (loans.length > 0){
    html += '<div style="font-size:11px;font-weight:800;color:var(--danger);text-transform:uppercase;letter-spacing:.04em;padding:8px 0 2px;border-top:1px solid rgba(30,45,80,.3);margin-top:8px">🏦 Prestiti attivi (' + loans.length + '/2)</div>';
    for (const l of loans){
      const remaining = l.toRepay - (l.repaid||0);
      const overdue = (game.day||1) > l.deadline;
      const daysLeft = l.deadline - (game.day||1);
      const borderClr = overdue ? "rgba(248,113,113,.4)" : "rgba(245,158,11,.3)";
      const gradBg = overdue ? "rgba(248,113,113,.4),rgba(220,80,80,.2)" : "rgba(245,158,11,.4),rgba(251,191,36,.2)";
      const typeClr = overdue ? "var(--danger)" : "#f59e0b";
      const remClr = overdue ? "var(--danger)" : "var(--text)";
      const statusLabel = overdue ? "Prestito — ⚠️ SCADUTO" : "Prestito";
      const deadlineText = overdue
        ? '<span style="color:var(--danger);font-weight:800">Scaduto da ' + Math.abs(daysLeft) + ' giorni!</span>'
        : 'Scadenza: giorno ' + l.deadline + ' (' + daysLeft + ' giorni rimasti)';

      html += '<div class="biz-card" style="border-color:' + borderClr + '">';
      html += '<div class="biz-card-main" style="cursor:default">';
      html += '<div class="biz-avatar" style="background:linear-gradient(135deg,' + gradBg + ')">🏦</div>';
      html += '<div class="biz-info">';
      html += '<div class="biz-type" style="color:' + typeClr + '">' + statusLabel + '</div>';
      html += '<div class="biz-name">€' + l.amount.toLocaleString("it-IT") + ' (interesse 30%)</div>';
      html += '<div class="biz-desc">Da restituire: €' + l.toRepay.toLocaleString("it-IT") + ' · Restituito: €' + (l.repaid||0).toLocaleString("it-IT") + ' · <b style="color:' + remClr + '">Rimangono: €' + remaining.toLocaleString("it-IT") + '</b></div>';
      html += '<div class="biz-desc">' + deadlineText + ' · Preso il giorno ' + l.dayTaken + '</div>';
      html += '</div></div></div>';
    }
  }

  body.innerHTML = html;

  body.querySelectorAll("[data-toggle-biz]").forEach(el => {
    el.addEventListener("click", () => {
      const idx = el.getAttribute("data-toggle-biz");
      const card = document.getElementById("bizCard" + idx);
      if (card) card.classList.toggle("expanded");
    });
  });
}

// ---------- Pin Bars (Money & Followers) ----------
let prevMoney = null;
let prevFollowers = null;
let moneyAnimFrame = null;
let followersAnimFrame = null;

function animateCountUp(el, from, to, duration, formatter){
  const start = performance.now();
  const diff = to - from;
  function tick(now){
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutCubic
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = from + diff * ease;
    el.textContent = formatter(current);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function showDelta(pinBar, delta, isPositive){
  // Remove existing delta elements
  pinBar.querySelectorAll(".pin-delta").forEach(e => e.remove());
  const d = document.createElement("span");
  d.className = "pin-delta" + (isPositive ? "" : " negative");
  d.textContent = (isPositive ? "+" : "") + (typeof delta === "string" ? delta : delta);
  pinBar.appendChild(d);
  setTimeout(() => d.remove(), 1300);
}

function triggerPulse(pinBar){
  pinBar.classList.remove("pulse");
  // Force reflow
  void pinBar.offsetWidth;
  pinBar.classList.add("pulse");
  setTimeout(() => pinBar.classList.remove("pulse"), 750);
}

function updatePinBars(){
  // Pin bars removed — money & follower values now shown in stats panel buttons
  // This function is kept as no-op for backward compatibility with callers
}

// ---------- Inline Stats Panel (SCHEDA PERSONAGGIO) ----------
// Garantisce che game.socialActive sia true se ci sono follower o profili
// Chiamata dopo ogni applyState per risolvere desync
function ensureSocialSync(){
  if (!game.socialActive) {
    const hasFollowers = Object.values(game.social||{}).some(v => v > 0);
    const hasProfiles = Object.keys(game.socialProfiles||{}).length > 0;
    if (hasFollowers || hasProfiles) game.socialActive = true;
  }
}

function renderStatsPanel(flash){
  if (!statsPanel) return;
  const wd = WEEK[game.weekdayIndex] || "—";

  let html = `<div class="stat-header">SCHEDA PERSONAGGIO${missedStateCount >= 2 ? ' <span style="color:var(--danger);font-size:10px;font-weight:700;margin-left:6px">⚠ sync in corso...</span>' : ''}</div>`;

  // Wrap all content in stat-inner for mobile collapse
  html += `<div class="stat-inner">`;

  // Survival stats row
  const healthPct = game.health ?? 100;
  const hungerPct = game.hunger ?? 100;
  const thirstPct = game.thirst ?? 100;
  const energyPct = game.energy ?? 100;

  const healthColor = healthPct > 60 ? "var(--ok)" : healthPct > 30 ? "#f59e0b" : "var(--danger)";
  const hungerColor = hungerPct > 40 ? "var(--ok)" : hungerPct > 20 ? "#f59e0b" : "var(--danger)";
  const thirstColor = thirstPct > 40 ? "var(--ok)" : thirstPct > 20 ? "#f59e0b" : "var(--danger)";
  const energyColor = energyPct > 50 ? "#f59e0b" : energyPct > 25 ? "#f97316" : "var(--danger)";

  html += `<div class="stat-survival-row">`;
  html += `<span class="stat-bar-item"><span class="stat-bar-label">❤️ ${healthPct}</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${healthPct}%;background:${healthColor}"></div></div></span>`;
  html += `<span class="stat-bar-item"><span class="stat-bar-label">🍔 ${hungerPct}</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${hungerPct}%;background:${hungerColor}"></div></div></span>`;
  html += `<span class="stat-bar-item"><span class="stat-bar-label">💧 ${thirstPct}</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${thirstPct}%;background:${thirstColor}"></div></div></span>`;
  html += `<span class="stat-bar-item"><span class="stat-bar-label">⚡ ${energyPct}</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${energyPct}%;background:${energyColor}"></div></div></span>`;
  html += `</div>`;

  // XP & Level row
  const xpNext = xpForLevel(game.level + 1);
  const xpPrev = xpForLevel(game.level);
  const xpProgress = xpNext > xpPrev ? Math.min(100, Math.round(((game.xp - xpPrev) / (xpNext - xpPrev)) * 100)) : 100;
  const fameLabels = ["Sconosciuto","Qualcuno ti nota","Ti riconoscono","Famoso","Star","Leggenda"];
  const fameColors = ["var(--muted)","#8b9cc0","#f59e0b","var(--ok)","var(--accent2)","#f59e0b"];

  html += '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">';
  html += '<span style="font-size:11px;font-weight:900;color:var(--accent2)">LV.' + game.level + '</span>';
  html += '<div style="flex:1;min-width:60px;height:6px;border-radius:4px;background:rgba(30,45,80,.6);overflow:hidden"><div style="height:100%;border-radius:4px;background:var(--accent);width:' + xpProgress + '%;transition:width .5s"></div></div>';
  html += '<span style="font-size:10px;color:var(--muted)">' + game.xp + '/' + xpNext + ' XP</span>';
  if (game.fame > 0) html += '<span style="font-size:10px;font-weight:800;color:' + fameColors[game.fame] + '">⭐ ' + fameLabels[game.fame] + '</span>';
  html += '</div>';

  // Main stat items
  const wantedLevel = game.wantedLevel ?? 0;
  const wantedLabels = ["Pulito","Sospetto","Ricercato","Molto ricercato","Pericoloso","Nemico pubblico"];
  const wantedColor = wantedLevel === 0 ? "var(--ok)" : wantedLevel <= 2 ? "#f59e0b" : "var(--danger)";
  const prisonText = game.inPrison ? `Sì (fino giorno ${game.prisonUntilDay || "?"})` : "No";

  const stats = [
    ["Giorno", `${game.day} (${wd})`],
    ["Ora", game.clock || "—"],
    ["Fiducia", (game.parentsTrust ?? 60) + "%"],
    ["Reputazione", (game.reputation ?? 50) + "%"],
  ];

  html += `<div class="stat-main-row">`;
  for (let i = 0; i < stats.length; i++){
    const [label, value] = stats[i];
    html += `<span class="stat-item">${label} <span class="stat-value">${value}</span></span>`;
    if (i < stats.length - 1) html += `<span class="stat-sep"></span>`;
  }
  html += `</div>`;

  // Crime status row
  html += `<div class="stat-crime-row">`;
  html += `<span class="stat-item">🚔 Ricercato <span class="stat-value" style="color:${wantedColor}">${wantedLabels[wantedLevel] || "?"} (${wantedLevel}/5)</span></span>`;
  if (game.inPrison) {
    html += `<span class="stat-sep"></span>`;
    html += `<span class="stat-item">⛓️ Prigione <span class="stat-value" style="color:var(--danger)">${prisonText}</span></span>`;
  }
  html += `</div>`;

  // === MONEY & FOLLOWER BUTTONS ROW ===
  const currentMoney = Number(game.money || 0);
  const currentFollowers = followersTotal();
  const hasBiz = (game.businesses || []).length > 0;
  const hasChannels = game.socialActive && (Object.keys(game.socialProfiles || {}).length > 0 || currentFollowers > 0);

  // Detect changes for flash effect
  const moneyChanged = _prevStatMoney !== null && _prevStatMoney !== currentMoney;
  const followersChanged = _prevStatFollowers !== null && _prevStatFollowers !== currentFollowers;
  const moneyDelta = currentMoney - (_prevStatMoney ?? currentMoney);
  const followersDelta = currentFollowers - (_prevStatFollowers ?? currentFollowers);
  _prevStatMoney = currentMoney;
  _prevStatFollowers = currentFollowers;

  html += `<div class="stat-btns-row">`;

  // Money button
  if (game.moneyActive) {
    html += `<div class="stat-btn enabled${moneyChanged ? ' flash-btn' : ''}" data-action="money">`;
    html += `<span class="stat-btn-icon">💰</span>`;
    html += `<span class="stat-btn-label">Soldi</span>`;
    html += `<span class="stat-btn-value">€${currentMoney.toFixed(2)}</span>`;
    if (moneyChanged) html += `<span class="stat-btn-delta ${moneyDelta >= 0 ? 'positive' : 'negative'}">${moneyDelta >= 0 ? '+' : ''}€${moneyDelta.toFixed(2)}</span>`;
    const numBiz = (game.businesses||[]).length;
    const numLoans = (game.loans||[]).length;
    const badges = [];
    if (numBiz > 0) badges.push(numBiz + " attività");
    if (numLoans > 0) badges.push(numLoans + " prestit" + (numLoans===1?"o":"i"));
    if (badges.length > 0) html += `<span class="stat-btn-badge">${badges.join(" · ")}</span>`;
    html += `</div>`;
  } else {
    html += `<div class="stat-btn disabled">`;
    html += `<span class="stat-btn-icon">💰</span>`;
    html += `<span class="stat-btn-label">Soldi</span>`;
    html += `<span class="stat-btn-value">—</span>`;
    html += `</div>`;
  }

  // Follower button
  if (game.socialActive) {
    html += `<div class="stat-btn enabled${followersChanged ? ' flash-btn' : ''}" data-action="social">`;
    html += `<span class="stat-btn-icon">👥</span>`;
    html += `<span class="stat-btn-label">Follower</span>`;
    html += `<span class="stat-btn-value">${currentFollowers > 0 ? currentFollowers.toLocaleString("it-IT") : "0"}</span>`;
    if (followersChanged) html += `<span class="stat-btn-delta ${followersDelta >= 0 ? 'positive' : 'negative'}">${followersDelta >= 0 ? '+' : ''}${followersDelta.toLocaleString("it-IT")}</span>`;
    const numChannels = Object.keys(game.socialProfiles || {}).length || Object.entries(game.social||{}).filter(([,v])=>v>0).length;
    if (numChannels > 0) html += `<span class="stat-btn-badge">${numChannels} canali</span>`;
    html += `</div>`;
  } else {
    html += `<div class="stat-btn disabled">`;
    html += `<span class="stat-btn-icon">👥</span>`;
    html += `<span class="stat-btn-label">Follower</span>`;
    html += `<span class="stat-btn-value">—</span>`;
    html += `</div>`;
  }

  html += `</div>`;

  // Abilities section
  const entries = Object.entries(game.abilities || {}).sort((a,b) => b[1] - a[1]);
  if (entries.length > 0){
    let totalPts = 0;
    entries.forEach(([,pts]) => totalPts += pts);

    html += `<div class="stat-abilities-header">Abilità (${entries.length}) — Totale: ${totalPts.toFixed(2)}P</div>`;
    html += `<div class="stat-abilities">`;
    for (const [name, pts] of entries){
      const display = Number.isInteger(pts) ? String(pts) + ".00" : pts.toFixed(2);
      let lvlColor = "rgba(139,156,192,.8)";
      if (pts >= 50) lvlColor = "#f59e0b";
      else if (pts >= 25) lvlColor = "var(--ok)";
      else if (pts >= 15) lvlColor = "var(--accent2)";
      html += `<span class="stat-ability" style="border-color:${pts >= 15 ? 'rgba(139,92,246,.3)' : 'rgba(30,45,80,.3)'}"><span style="color:${lvlColor}">${name}</span> <b>${display}</b></span>`;
    }
    html += `</div>`;
  }

  // NPC trust section
  const npcEntries = Object.entries(game.npcTrust || {}).sort((a,b) => b[1] - a[1]);
  if (npcEntries.length > 0){
    html += `<div class="stat-abilities-header">Fiducia NPC (${npcEntries.length})</div>`;
    html += `<div class="stat-abilities">`;
    for (const [name, trust] of npcEntries){
      let trustColor = trust > 70 ? "var(--ok)" : trust > 40 ? "rgba(139,156,192,.8)" : trust > 20 ? "#f59e0b" : "var(--danger)";
      html += `<span class="stat-ability"><span style="color:${trustColor}">${name}</span> <b>${trust}</b></span>`;
    }
    html += `</div>`;
  }

  // Missions button
  const totalMissions = Object.values(MISSION_CATEGORIES).reduce((a,b) => a + b.length, 0);
  const completedCount = (game.completedMissions || []).length;
  const diaryCount = (game.vacationDiary || []).length + (game.onVacation ? 1 : 0);
  html += '<div class="stat-btns-row">';
  html += '<div class="stat-btn enabled" data-action="missions">';
  html += '<span class="stat-btn-icon">🎯</span>';
  html += '<span class="stat-btn-label">Missioni</span>';
  html += '<span class="stat-btn-value">' + completedCount + '/' + totalMissions + '</span>';
  html += '</div>';
  // Second row: diary + register
  const regCount = (game.register?.homework?.length||0) + (game.register?.grades?.length||0) + (game.register?.notes?.length||0);
  html += '<div class="stat-btns-row">';
  html += '<div class="stat-btn ' + (diaryCount > 0 ? 'enabled' : 'disabled') + '" data-action="diary">';
  html += '<span class="stat-btn-icon">📔</span>';
  html += '<span class="stat-btn-label">Diario</span>';
  html += '<span class="stat-btn-value">' + diaryCount + '</span>';
  html += '</div>';
  html += '<div class="stat-btn ' + (regCount > 0 ? 'enabled' : 'disabled') + '" data-action="register">';
  html += '<span class="stat-btn-icon">📒</span>';
  html += '<span class="stat-btn-label">Registro</span>';
  html += '<span class="stat-btn-value">' + regCount + '</span>';
  html += '</div>';
  html += '</div>';
  // Third row: leaderboard
  const livesCount = (game.pastLives || []).length;
  html += '<div class="stat-btns-row">';
  html += '<div class="stat-btn enabled" data-action="leaderboard" style="flex:1">';
  html += '<span class="stat-btn-icon">🏅</span>';
  html += '<span class="stat-btn-label">Classifica</span>';
  html += '<span class="stat-btn-value">' + (livesCount > 0 ? livesCount + ' vite' : 'XP: ' + (game.xp||0).toLocaleString("it-IT")) + '</span>';
  html += '</div>';
  html += '</div>';

  // Relationships display
  if (game.bestFriend || game.partner || game.rival) {
    html += '<div class="stat-abilities-header">💛 Relazioni Speciali</div>';
    html += '<div class="stat-abilities">';
    if (game.bestFriend) html += '<span class="stat-ability" style="border-color:rgba(250,204,21,.3)">💛 <b>Migliore amico:</b> ' + game.bestFriend + '</span>';
    if (game.partner) html += '<span class="stat-ability" style="border-color:rgba(248,113,113,.3)">❤️ <b>Fidanzato/a:</b> ' + game.partner + '</span>';
    if (game.rival) html += '<span class="stat-ability" style="border-color:rgba(139,92,246,.3)">⚔️ <b>Rivale:</b> ' + game.rival + '</span>';
    html += '</div>';
  }

  html += `</div>`; // close stat-inner

  // Preserve mobile-open state
  const wasOpen = statsPanel.classList.contains("mobile-open");
  statsPanel.innerHTML = html;
  if (wasOpen) statsPanel.classList.add("mobile-open");

  // Mobile toggle: click header to expand/collapse
  const header = statsPanel.querySelector(".stat-header");
  if (header) {
    header.addEventListener("click", () => {
      statsPanel.classList.toggle("mobile-open");
    });
  }

  // Attach click handlers for stat buttons
  statsPanel.querySelectorAll("[data-action='money']").forEach(el => {
    el.addEventListener("click", () => { renderBizModal(); showModal("bizModal"); });
  });
  statsPanel.querySelectorAll("[data-action='social']").forEach(el => {
    el.addEventListener("click", () => { renderSocialModal(); showModal("socialModal"); });
  });
  statsPanel.querySelectorAll("[data-action='missions']").forEach(el => {
    el.addEventListener("click", () => { renderMissionsModal(null); showModal("missionsModal"); });
  });
  statsPanel.querySelectorAll("[data-action='diary']").forEach(el => {
    el.addEventListener("click", () => { renderVacationDiary(); showModal("diaryModal"); });
  });
  statsPanel.querySelectorAll("[data-action='register']").forEach(el => {
    el.addEventListener("click", () => { renderRegisterModal(null); showModal("registerModal"); });
  });
  statsPanel.querySelectorAll("[data-action='leaderboard']").forEach(el => {
    el.addEventListener("click", () => { renderLeaderboardModal(); showModal("leaderboardModal"); });
  });

  // Flash animation
  if (flash) {
    statsPanel.classList.remove("flash");
    void statsPanel.offsetWidth;
    statsPanel.classList.add("flash");
    setTimeout(() => statsPanel.classList.remove("flash"), 650);
  }
}

// ---------- Intro ----------
function intro(){
  lastOptions = [
    "🎮 Inizia con Tutorial (consigliato)",
    "⚡ Inizia senza Tutorial",
    "Calcio, Disegno, Cucina",
    "Musica, Programmazione, Calcio",
    "Scrivo io le mie abilità"
  ];

  const introText =
`YO! IO SONO JAXXX! 😎🔥
Benvenuto in **Un'Altra Vita** — il simulatore dove puoi fare TUTTO.

Studia, lavora, apri attività, diventa famoso, fai amicizie, vai in vacanza... oppure rapina una banca, scappa dalla polizia, vai al casinò. Ogni scelta ha conseguenze REALI.

📱 500 missioni · 🧠 Abilità infinite · 🌍 25 paesi · 🏪 12 negozi · 20 compagni

**Come vuoi iniziare?**

1) 🎮 **Tutorial** — Ti guido io per 3 giorni: giorno 1 vita normale, giorno 2 qualcosa di illegale, giorno 3 creatività. Impari tutto giocando!
2) ⚡ **Senza Tutorial** — Scegli 3 abilità e vai! Per esperti.
3) Calcio, Disegno, Cucina (abilità pronte)
4) Musica, Programmazione, Calcio
5) Scrivo io le mie 3 abilità
`;

  addMsg("ai", introText);
  history.push({ role: "assistant", content: introText });
  persist();
}

// ---------- Sidebar ----------
function renderSidebar(){
  const meta = loadSlotsMeta();
  sidebarSlots.innerHTML = "";

  for (const slot of meta.slots){
    const isActive = slot.id === meta.activeSlotId;
    const el = document.createElement("div");
    el.className = "slot-item" + (isActive ? " active" : "");

    // Leggi dati dello slot per meta info
    const slotData = loadSlotData(slot.id);
    const slotGame = slotData?.game;
    const dayInfo = slotGame ? `Giorno ${slotGame.day}` : "Nuovo";
    const ageInfo = slotGame?.age ? `${slotGame.age} anni` : "";
    const metaText = [dayInfo, ageInfo].filter(Boolean).join(" · ");

    el.innerHTML = `
      <div class="slot-icon">${(slot.name || "?")[0].toUpperCase()}</div>
      <div class="slot-info">
        <div class="slot-name" data-slotid="${slot.id}">${escapeHtml(slot.name)}</div>
        <div class="slot-meta">${escapeHtml(metaText)}</div>
      </div>
      <button class="slot-close" data-closeid="${slot.id}" title="Chiudi questa vita">✕</button>
    `;

    // Click to switch
    el.addEventListener("click", (e) => {
      if (e.target.closest(".slot-close")) return;
      if (e.target.closest(".slot-rename-input")) return;
      if (isActive) return;
      switchToSlot(slot.id);
    });

    // Double-click name to rename
    const nameEl = el.querySelector(".slot-name");
    nameEl.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      startRenaming(slot.id, nameEl);
    });

    // Close button
    const closeBtn = el.querySelector(".slot-close");
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeSlot(slot.id);
    });

    sidebarSlots.appendChild(el);
  }

  // Update new life button state
  btnNewLife.disabled = meta.slots.length >= MAX_SLOTS;
}

function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function startRenaming(slotId, nameEl){
  const meta = loadSlotsMeta();
  const slot = meta.slots.find(s => s.id === slotId);
  if (!slot) return;

  const renameInput = document.createElement("input");
  renameInput.type = "text";
  renameInput.className = "slot-rename-input";
  renameInput.value = slot.name;
  renameInput.maxLength = 30;

  nameEl.innerHTML = "";
  nameEl.appendChild(renameInput);
  renameInput.focus();
  renameInput.select();

  const finish = () => {
    const newName = renameInput.value.trim() || slot.name;
    slot.name = newName;
    saveSlotsMeta(meta);
    renderSidebar();
  };

  renameInput.addEventListener("blur", finish);
  renameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); renameInput.blur(); }
    if (e.key === "Escape") { renameInput.value = slot.name; renameInput.blur(); }
  });
}

function createNewSlot(){
  const meta = loadSlotsMeta();
  if (meta.slots.length >= MAX_SLOTS) return;

  // Salva lo slot attivo prima di cambiare
  if (meta.activeSlotId) {
    persist();
  }

  const id = generateSlotId();
  const num = meta.slots.length + 1;
  const name = "Vita " + num;

  meta.slots.push({ id, name, createdAt: Date.now() });
  meta.activeSlotId = id;
  saveSlotsMeta(meta);

  // Reset game state per il nuovo slot
  resetGameState();
  history.length = 0;
  lastOptions = [];
  chatEl.innerHTML = "";

  // Avvia intro per il nuovo slot
  game.day = 1;
  game.weekdayIndex = 0;
  game.clock = "07:00";
  persist();
  intro();

  renderSidebar();
  renderStatsPanel();
  updatePinBars();
}

function switchToSlot(slotId){
  const meta = loadSlotsMeta();
  if (meta.activeSlotId === slotId) return;

  // Salva lo slot corrente
  if (meta.activeSlotId) {
    persist();
  }

  meta.activeSlotId = slotId;
  saveSlotsMeta(meta);

  // Reset locale e carica il nuovo slot
  resetGameState();
  history.length = 0;
  lastOptions = [];
  chatEl.innerHTML = "";

  const ok = restore();
  if (!ok) {
    game.day = 1;
    game.weekdayIndex = 0;
    game.clock = "07:00";
    persist();
    intro();
  }

  renderSidebar();
  renderStatsPanel();
  updatePinBars();
}

function closeSlot(slotId){
  const meta = loadSlotsMeta();
  const slot = meta.slots.find(s => s.id === slotId);
  if (!slot) return;

  if (!confirm(`Sei sicuro di voler chiudere "${slot.name}"? Questa vita verrà cancellata.`)) return;

  // Cancella dati
  deleteSlotData(slotId);
  meta.slots = meta.slots.filter(s => s.id !== slotId);

  // Se era lo slot attivo, passa a un altro
  if (meta.activeSlotId === slotId) {
    if (meta.slots.length > 0) {
      meta.activeSlotId = meta.slots[0].id;
    } else {
      meta.activeSlotId = null;
    }
    saveSlotsMeta(meta);
    location.reload();
    return;
  }

  saveSlotsMeta(meta);
  renderSidebar();
}

// Sidebar toggle
function toggleSidebar(show){
  if (show) {
    sidebar.classList.remove("hidden");
    sidebarOpenBtn.classList.remove("visible");
  } else {
    sidebar.classList.add("hidden");
    sidebarOpenBtn.classList.add("visible");
  }
}

// ---------- Migration from old save ----------
function migrateOldSave(){
  const OLD_KEY = "unaltravita_v10";
  const oldRaw = localStorage.getItem(OLD_KEY);
  if (!oldRaw) return false;

  try {
    const oldData = JSON.parse(oldRaw);
    if (!oldData?.game) return false;

    const meta = loadSlotsMeta();
    // Solo se non ci sono già slot
    if (meta.slots.length > 0) return false;

    const id = generateSlotId();
    meta.slots.push({ id, name: "Vita 1", createdAt: Date.now() });
    meta.activeSlotId = id;
    saveSlotsMeta(meta);
    saveSlotData(id, oldData);

    // Rimuovi il vecchio salvataggio
    localStorage.removeItem(OLD_KEY);
    return true;
  } catch {
    return false;
  }
}

// ---------- Main ----------
export function initUI(){
  ensureClassmates();

  // Migrazione vecchi salvataggi
  migrateOldSave();

  // Sidebar event listeners
  sidebarToggle.addEventListener("click", () => toggleSidebar(false));
  sidebarOpenBtn.addEventListener("click", () => toggleSidebar(true));
  btnNewLife.addEventListener("click", createNewSlot);

  btnReset.addEventListener("click", resetAll);

  // Modal close buttons
  const socialModalClose = document.getElementById("socialModalClose");
  if (socialModalClose) socialModalClose.addEventListener("click", () => hideModal("socialModal"));
  const bizModalClose = document.getElementById("bizModalClose");
  if (bizModalClose) bizModalClose.addEventListener("click", () => hideModal("bizModal"));
  const missionsModalClose = document.getElementById("missionsModalClose");
  if (missionsModalClose) missionsModalClose.addEventListener("click", () => hideModal("missionsModal"));
  const diaryModalClose = document.getElementById("diaryModalClose");
  if (diaryModalClose) diaryModalClose.addEventListener("click", () => hideModal("diaryModal"));
  const registerModalClose = document.getElementById("registerModalClose");
  if (registerModalClose) registerModalClose.addEventListener("click", () => hideModal("registerModal"));
  const leaderboardModalClose = document.getElementById("leaderboardModalClose");
  if (leaderboardModalClose) leaderboardModalClose.addEventListener("click", () => hideModal("leaderboardModal"));

  // Close modals on backdrop click
  const socialModal = document.getElementById("socialModal");
  if (socialModal) socialModal.addEventListener("click", (e) => { if (e.target === socialModal) hideModal("socialModal"); });
  const bizModal = document.getElementById("bizModal");
  if (bizModal) bizModal.addEventListener("click", (e) => { if (e.target === bizModal) hideModal("bizModal"); });
  const missionsModal = document.getElementById("missionsModal");
  if (missionsModal) missionsModal.addEventListener("click", (e) => { if (e.target === missionsModal) hideModal("missionsModal"); });
  const diaryModal = document.getElementById("diaryModal");
  if (diaryModal) diaryModal.addEventListener("click", (e) => { if (e.target === diaryModal) hideModal("diaryModal"); });
  const registerModal = document.getElementById("registerModal");
  if (registerModal) registerModal.addEventListener("click", (e) => { if (e.target === registerModal) hideModal("registerModal"); });
  const leaderboardModal = document.getElementById("leaderboardModal");
  if (leaderboardModal) leaderboardModal.addEventListener("click", (e) => { if (e.target === leaderboardModal) hideModal("leaderboardModal"); });

  // Death recap button
  const deathRecapBtn = document.getElementById("deathRecapBtn");
  if (deathRecapBtn) {
    deathRecapBtn.addEventListener("click", () => {
      const recap = document.getElementById("deathRecap");
      if (recap && recap.style.display === "block") {
        recap.style.display = "none";
        deathRecapBtn.textContent = "📊 RIEPILOGO";
      } else {
        renderDeathRecap();
        deathRecapBtn.textContent = "📊 NASCONDI";
      }
    });
  }

  // Death reset button
  const deathResetBtn = document.getElementById("deathResetBtn");
  if (deathResetBtn) {
    deathResetBtn.addEventListener("click", () => {
      // Reset the current slot's game state
      resetGameState();
      history.length = 0;
      lastOptions = [];
      chatEl.innerHTML = "";
      hideDeathOverlay();
      persist();
      intro();
      renderStatsPanel();
      updatePinBars();
    });
  }

  input.addEventListener("input", () => {
    input.style.height = "0px";
    input.style.height = Math.min(180, input.scrollHeight) + "px";
  });

  // Invio con Enter (Shift+Enter per a capo)
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (game.alive === false) return; // Dead, can't play

    const raw = input.value.trim();
    if (!raw) return;

    input.value = "";
    input.style.height = "56px";

    const userText = normalizeUserInput(raw);

    // Tutorial activation check
    const rawLower = raw.toLowerCase();
    if (game.day === 1 && !game.tutorial && (rawLower.includes("tutorial") || raw.trim() === "1" || rawLower.includes("🎮"))) {
      game.tutorial = true;
      game.tutorialDay = 1;
    }
    // Tutorial day tracking — advance tutorialDay when game day changes
    if (game.tutorial && game.tutorialDay > 0) {
      if (game.day <= 1) game.tutorialDay = 1;
      else if (game.day === 2) game.tutorialDay = 2;
      else if (game.day === 3) game.tutorialDay = 3;
      else game.tutorialDay = 0; // tutorial finished after day 3
    }

    // Mostra quello che hai scritto tu (anche "1")
    addMsg("user", raw);
    history.push({ role:"user", content: userText });

    const sys = { role:"system", content: buildSystemPrompt() };
    const recent = history.slice(-20).map(m => ({ role:m.role, content:m.content }));
    const messages = [sys, ...recent];

    try{
      const reply = await callAI(messages);
      const { clean, stateLine } = splitHidden(reply);

      // Show message to user immediately (don't wait for state retry)
      addMsg("ai", clean);
      history.push({ role:"assistant", content: clean });

      // Check if Jax is asking to create a channel or business → show inline form
      maybeShowChannelForm(clean);
      maybeShowBusinessForm(clean);
      maybeShowVacationForm(clean);
      maybeShowForms(clean);

      const opts = extractOptionsFromText(clean);
      if (opts) lastOptions = opts;

      let kv = parseState(stateLine);
      let stateFound = stateLine && Object.keys(kv).length >= 2;

      // FALLBACK: Extract followers from narrative if AI forgot social= in STATE
      // Detect platform name in surrounding text for better accuracy
      if (!kv.social && clean) {
        const followerPatterns = [
          /\+(\d[\d.,]*)\s*(?:nuov[io]?\s*)?(?:follower|iscritti|seguaci)/gi,
          /(\d[\d.,]*)\s*(?:nuov[io]?\s*)?(?:follower|iscritti|seguaci)\s*(?:in pi\xf9|guadagnat|nuovi)/gi,
          /(?:guadagn[aio]+|ottien[ei]+|rice[vb]+|cresci[ue]*)\s*(\d[\d.,]*)\s*(?:follower|iscritti)/gi,
          /follower[^\d]*(\d[\d.,]*)/gi,
        ];
        for (const pat of followerPatterns) {
          pat.lastIndex = 0;
          const match = pat.exec(clean);
          if (match) {
            const num = parseInt(match[1].replace(/[.,]/g, ''));
            if (num > 0 && num < 1000000) {
              // Detect platform from surrounding text
              const lc = clean.toLowerCase();
              let activePlatform = null;
              for (const ch of ["TikTok","Instagram","YouTube","Facebook","X","Snapchat","WhatsApp"]) {
                if (lc.includes(ch.toLowerCase())) { activePlatform = ch; break; }
              }
              if (!activePlatform) activePlatform = Object.keys(game.socialProfiles || {})[0];
              if (!activePlatform) {
                const active = Object.entries(game.social||{}).filter(([,v])=>v>0);
                if (active.length > 0) activePlatform = active[0][0];
              }
              if (!activePlatform) activePlatform = "TikTok";
              kv.social = activePlatform + ':+' + num;
              break;
            }
          }
        }
      }

      // Auto-retry: if [[STATE]] was missing, ask the AI for just the state line
      if (!stateFound) {
        try {
          const retryMessages = [
            sys,
            ...recent.slice(-10),
            { role: "assistant", content: reply },
            { role: "user", content: "SISTEMA TECNICO AUTOMATICO: La riga [[STATE]] non è stata trovata nella risposta precedente. Rispondi ESCLUSIVAMENTE con la riga [[STATE]] aggiornata, senza nessun altro testo.\nFormato obbligatorio: [[STATE]] clock=HH:MM; day=N; weekdayIndex=0-6; abilities=Abilita:+x.xx; hunger=-N; thirst=-N; health=+/-N; parentsTrust=+/-N; reputation=+/-N; money=+0; wantedLevel=0; alive=true" }
          ];
          const retryReply = await callAI(retryMessages);
          const retryResult = splitHidden(retryReply);
          if (retryResult.stateLine) {
            const retryKv = parseState(retryResult.stateLine);
            if (Object.keys(retryKv).length >= 2) {
              kv = retryKv;
              stateFound = true;
            }
          }
          // Last resort: try parsing entire retry reply as bare state
          if (!stateFound) {
            const fallbackKv = parseState("[[STATE]] " + retryReply.replace(/\r?\n/g, ' '));
            if (Object.keys(fallbackKv).length >= 2) {
              kv = fallbackKv;
              stateFound = true;
            }
          }
        } catch (retryErr) {
          // Silent fail — continue without state update
        }
      }

      // Save previous state for change detection
      const prevClock = game.clock;
      const prevDay = game.day;
      const prevRep = game.reputation;
      const prevTrust = game.parentsTrust;
      applyState(kv);

      // FIX: Force hunger recovery when player eats
      const justAte = !!kv.lastMealTime;
      const justDrank = !!kv.lastDrinkTime;
      
      if (justAte) {
        // Player ate — ensure hunger goes UP no matter what AI sent
        const currentHunger = game.hunger ?? 100;
        if (currentHunger < 85) {
          // Force minimum +20 recovery, on top of whatever AI sent
          game.hunger = Math.min(100, currentHunger + 20);
        }
      }
      if (justDrank) {
        // Player drank — ensure thirst goes UP
        const currentThirst = game.thirst ?? 100;
        if (currentThirst < 85) {
          game.thirst = Math.min(100, currentThirst + 25);
        }
      }
      
      // Detect sleeping: if clock jumped 6+ hours forward, recover energy
      const prevMins = hhmmToMinutes(prevClock);
      const newMins = hhmmToMinutes(game.clock);
      if (prevMins != null && newMins != null) {
        let elapsed = newMins - prevMins;
        if (elapsed < 0) elapsed += 24 * 60;
        if (elapsed >= 360) { // 6+ hours = likely sleeping
          // Recover energy heavily when sleeping
          game.energy = Math.min(100, (game.energy ?? 50) + Math.round(elapsed / 60 * 12));
          // Also recover some health
          game.health = Math.min(100, (game.health ?? 100) + 10);
        }
      }

      // Auto-decay hunger/thirst if AI didn't include them AND player didn't eat/drink
      if (game.clock !== prevClock && (!kv.hunger || !kv.thirst)) {
        autoDecayHungerThirst(prevClock, game.clock, !kv.hunger && !justAte, !kv.thirst && !justDrank);
      }

      // Track missed state updates
      if (stateFound) {
        missedStateCount = 0;
      } else {
        missedStateCount++;
      }

      // 1. Apply mission flags from AI FIRST
      if (kv.missionFlag) {
        if (!game._missionFlags) game._missionFlags = {};
        const flags = kv.missionFlag.split(",").map(s => s.trim());
        for (const f of flags) {
          if (f.includes(":")) {
            const [k, v] = f.split(":").map(s => s.trim());
            const numVal = Number(v);
            if (!isNaN(numVal)) {
              game._missionFlags[k] = (game._missionFlags[k] || 0) + numVal;
            } else {
              game._missionFlags[k] = true;
            }
          } else {
            game._missionFlags[f] = true;
          }
        }
      }
      // Auto-set flags from state
      if (game.inPrison) { if (!game._missionFlags) game._missionFlags = {}; game._missionFlags.wentToPrison = true; game._missionFlags.arrested = true; }

      // 2. Check missions (flags are now up to date)
      const newMissions = checkMissions();
      if (newMissions && newMissions.length > 0) {
        for (const m of newMissions) {
          addMsg("ai", "🏆 **MISSIONE COMPLETATA!** " + m.text + " (+" + m.xpReward + " XP)");
        }
      }

      // 3. Recalc XP AFTER missions (includes newly completed)
      recalcXP();
      updateFame();
      // Energy: influenced by hunger and health, but doesn't override sleep recovery
      if (!justAte) game.energy = Math.max(0, Math.min(game.energy ?? 100, Math.round((game.hunger ?? 100) * 0.7 + (game.health ?? 100) * 0.3)));

      // 4. Consequence notifications (reputation/trust changes)
      if (prevRep != null && game.reputation !== prevRep) {
        const delta = game.reputation - prevRep;
        if (Math.abs(delta) >= 5) {
          if (delta > 0) addMsg("ai", "📈 **Reputazione salita!** +" + delta + " → ora " + game.reputation + "/100");
          else addMsg("ai", "📉 **Reputazione calata!** " + delta + " → ora " + game.reputation + "/100" + (game.reputation < 25 ? " — I compagni ti guardano male..." : ""));
        }
      }
      if (prevTrust != null && game.parentsTrust !== prevTrust) {
        const delta = game.parentsTrust - prevTrust;
        if (Math.abs(delta) >= 5) {
          if (delta > 0) addMsg("ai", "👨‍👩‍👧 **Fiducia genitori salita!** +" + delta + " → ora " + game.parentsTrust + "/100");
          else addMsg("ai", "👨‍👩‍👧 **Fiducia genitori calata!** " + delta + " → ora " + game.parentsTrust + "/100" + (game.parentsTrust < 20 ? " — I tuoi genitori sono furiosi!" : ""));
        }
      }

      // 5. Daily recap when day changes
      if (prevDay && game.day > prevDay) {
        const completedToday = (game.completedMissions||[]).filter(m => true).length; // total
        const recap = [];
        const abilityGains = Object.entries(game.abilities||{}).filter(([,v]) => v > 0).length;
        if (abilityGains > 0) recap.push("🧠 " + abilityGains + " abilità attive");
        if (followersTotal() > 0) recap.push("👥 " + followersTotal().toLocaleString("it-IT") + " follower");
        if (game.money > 0) recap.push("💰 €" + Number(game.money).toFixed(0));
        if (newMissions && newMissions.length > 0) recap.push("🏆 " + newMissions.length + " missioni completate oggi");
        if (recap.length > 0) {
          addMsg("ai", "🌅 **Fine giorno " + prevDay + "** — " + recap.join(" · "));
        }
        // Tutorial day advance
        if (game.tutorial && game.tutorialDay > 0) {
          if (game.day === 2) game.tutorialDay = 2;
          else if (game.day === 3) game.tutorialDay = 3;
          else if (game.day >= 4 && game.tutorialDay > 0) {
            game.tutorialDay = 0;
            addMsg("ai", "🎮 **Tutorial completato!** Ora la tua vita è nelle tue mani. Buona fortuna! 😎");
          }
        }
      }

      persist();
      renderSidebar();
      renderStatsPanel(stateFound);
      updatePinBars();
      refreshOpenModals();

      // Check for death
      checkDeath();
    }catch(err){
      addMsg("ai","Errore: " + (err?.message || err));
    }
  });

  // Carica lo stato
  let meta = loadSlotsMeta();

  // Se non ci sono slot, crea il primo automaticamente
  if (meta.slots.length === 0) {
    const id = generateSlotId();
    meta.slots.push({ id, name: "Vita 1", createdAt: Date.now() });
    meta.activeSlotId = id;
    saveSlotsMeta(meta);
  }

  // Se non c'è slot attivo, attiva il primo
  if (!meta.activeSlotId && meta.slots.length > 0) {
    meta.activeSlotId = meta.slots[0].id;
    saveSlotsMeta(meta);
  }

  const ok = restore();

  // Initialize/refresh missions and XP
  generateMissions();
  recalcXP();
  updateFame();
  game.energy = Math.max(0, Math.min(100, Math.round((game.hunger ?? 100) * 0.8 + (game.health ?? 100) * 0.2)));

  // Render sidebar & stats panel
  renderSidebar();
  renderStatsPanel();
  updatePinBars();

  // Se non c'è salvataggio: crea stato iniziale + intro
  if (!ok){
    game.day = 1;
    game.weekdayIndex = 0; // Lunedì
    game.clock = "07:00";
    persist();
    intro();
    return;
  }

  // Se c'è salvataggio ma la chat è vuota (bug, cache, ecc.): forza intro
  const hasAnyMessage = chatEl.querySelector(".msg");
  if (!hasAnyMessage){
    intro();
  }

  // Check if player was dead when loaded
  checkDeath();
}
