import { Preferences } from '@capacitor/preferences';

// PASTE your Google Apps Script Web App URL here after deploying Code.gs
export const CONFIG_ENDPOINT = 'https://script.google.com/macros/s/PASTE_YOUR_DEPLOYMENT_ID/exec';

// Fallback number used until the first successful fetch (also used if offline on first launch)
export const DEFAULT_PHONE = '971500000000';

export type AppConfig = {
  phone: string;      // digits only, with country code, no +
  whatsapp: string;   // usually same as phone
  updatedAt?: string;
};

const CACHE_KEY = 'ajf_config_v1';

export async function loadConfig(): Promise<AppConfig> {
  // 1) Read cached value first for instant UI
  const cached = await Preferences.get({ key: CACHE_KEY });
  let current: AppConfig = cached.value
    ? JSON.parse(cached.value)
    : { phone: DEFAULT_PHONE, whatsapp: DEFAULT_PHONE };

  // 2) Refresh from Apps Script in background
  try {
    const res = await fetch(`${CONFIG_ENDPOINT}?action=config&t=${Date.now()}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.phone) {
        current = {
          phone: String(data.phone).replace(/\D/g, ''),
          whatsapp: String(data.whatsapp || data.phone).replace(/\D/g, ''),
          updatedAt: data.updatedAt
        };
        await Preferences.set({ key: CACHE_KEY, value: JSON.stringify(current) });
      }
    }
  } catch { /* offline — keep cached */ }

  return current;
}

export async function submitLead(payload: Record<string, string>) {
  try {
    await fetch(`${CONFIG_ENDPOINT}?action=lead`, {
      method: 'POST',
      // no custom headers => avoids CORS preflight from mobile webview
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.warn('lead log failed', e);
  }
}
