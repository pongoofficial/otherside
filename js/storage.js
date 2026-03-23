const KEY = "game_state_v1";

export function loadState() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function defaultState() {
  return {
    level: 1,
    xp: 0,
    skillPoints: 0,

    money: 0,
    followers: 0,
    fakeFollowers: 0,

    // limite domande
    questionsLeft: 15,

    // vite/slot
    lifeSlotsOwned: 1,
    lives: [{ name: "Vita 1", alive: true }],

    classmates: [],

    paidModes: {
      ultra_strana: false,
      illegale: false,
    }
  };
}
