import { Capacitor, registerPlugin } from "@capacitor/core";

interface TapsellAdsPlugin {
  showInterstitial(): Promise<void>;
}

const TapsellAds = registerPlugin<TapsellAdsPlugin>("TapsellAds");
const GAMES_BETWEEN_INTERSTITIALS = 3;
const GAMES_PLAYED_KEY = "mastermind-games-before-tapsell-ad";

export const showTapsellInterstitial = async (): Promise<void> => {
  if (Capacitor.getPlatform() !== "android") {
    return;
  }

  try {
    const gamesPlayed = Number(localStorage.getItem(GAMES_PLAYED_KEY) || 0) + 1;
    localStorage.setItem(GAMES_PLAYED_KEY, String(gamesPlayed));

    if (gamesPlayed % GAMES_BETWEEN_INTERSTITIALS !== 0) {
      return;
    }

    await TapsellAds.showInterstitial();
  } catch (error) {
    // Ads are optional; an unavailable ad must never interrupt the game flow.
    console.warn("Tapsell interstitial was not shown", error);
  }
};
