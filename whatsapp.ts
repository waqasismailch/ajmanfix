import { Browser } from '@capacitor/browser';

export async function openWhatsApp(phone: string, message: string) {
  const cleanPhone = phone.replace(/\D/g, '');
  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  try {
    await Browser.open({ url });
  } catch {
    window.open(url, '_blank');
  }
}

export function openTel(phone: string) {
  const cleanPhone = phone.replace(/\D/g, '');
  window.location.href = `tel:+${cleanPhone}`;
}
