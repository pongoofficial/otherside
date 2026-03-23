export const CONFIG = {
  MAX_LEVEL: 3000,

  // Domande AI
  QUESTIONS_PER_BLOCK: 15,
  AD_REWARD_QUESTIONS: 15,

  // Supermercato
  MONEY_RATE: { coinsPerEuro: 1_000_000 },   // 1mln = 1€
  MONEY_AD_REWARD: 5_000,                   // 1 AD = 5k

  FAKE_FOLLOWERS_RATE: { perEuro: 500_000 }, // 500k = 0,50€ (quindi 1€ = 1M)
  FAKE_FOLLOWERS_AD_REWARD: 10_000,          // 1 AD = 10k

  // Modalità a pagamento
  PAID_MODES: [
    { id: "ultra_strana", name: "Ultra strana", priceEuro: 0.50 },
    { id: "illegale", name: "Illegale", priceEuro: 1.00 },
  ],

  // Slot vite
  MAX_LIVES_ACTIVE: 3,
  EXTRA_LIFE_SLOT_PRICE_EURO: 1.00,
};
