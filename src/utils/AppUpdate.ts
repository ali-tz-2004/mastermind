import { App } from "@capacitor/app";
import { AppLauncher } from "@capacitor/app-launcher";
import { Capacitor } from "@capacitor/core";

const APP_ID = "com.ali.tz.mastermind";
const UPDATE_INFO_URL =
  "https://raw.githubusercontent.com/ali-tz-2004/mastermind/master/public/app-update.json";
const MARKET_URL = `https://cafebazaar.ir/app/${APP_ID}`;
const BAZAAR_URL = `bazaar://details?id=${APP_ID}`;
const DISMISSED_UPDATE_KEY = "mastermind-dismissed-update-code";

interface UpdateInfo {
  latestVersionCode: number;
}

export async function checkForAppUpdate(): Promise<number | null> {
  if (!Capacitor.isNativePlatform()) return null;

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    let response: Response;
    try {
      response = await fetch(`${UPDATE_INFO_URL}?t=${Date.now()}`, {
        cache: "no-store",
        signal: controller.signal,
      });
    } finally {
      window.clearTimeout(timeout);
    }

    if (!response.ok) return null;

    const updateInfo = (await response.json()) as UpdateInfo;
    const latestVersionCode = Number(updateInfo.latestVersionCode);
    if (!Number.isInteger(latestVersionCode)) return null;

    const appInfo = await App.getInfo();
    const installedVersionCode = Number(appInfo.build);
    if (!Number.isInteger(installedVersionCode)) return null;

    const dismissedVersionCode = Number(
      localStorage.getItem(DISMISSED_UPDATE_KEY),
    );
    if (
      latestVersionCode <= installedVersionCode ||
      dismissedVersionCode === latestVersionCode
    ) {
      return null;
    }

    return latestVersionCode;
  } catch {
    // Update checks are best-effort; offline users can continue playing.
    return null;
  }
}

export function dismissAppUpdate(versionCode: number): void {
  localStorage.setItem(DISMISSED_UPDATE_KEY, String(versionCode));
}

export async function openBazaarUpdatePage(): Promise<void> {
  try {
    const result = await AppLauncher.openUrl({ url: BAZAAR_URL });
    if (result.completed) return;
  } catch {
    // Bazaar may not be installed; fall back to its web listing.
  }

  await AppLauncher.openUrl({ url: MARKET_URL });
}
