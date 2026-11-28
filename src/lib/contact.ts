export const WHATSAPP_URL =
  createWhatsAppUrl(
    "Halo Daru, saya tertarik ngobrol soal project digital. Bisa diskusi?"
  );

export function createWhatsAppUrl(message: string) {
  return "https://wa.me/6281311506025?text=" + encodeURIComponent(message);
}

export const EMAIL_ADDRESS = "daru.fahma@gmail.com";

/** The same number as in createWhatsAppUrl, written the way clients type it. */
export const WHATSAPP_DISPLAY = "0813-1150-6025";
