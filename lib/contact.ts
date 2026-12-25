import { USER_DATA } from "@/lib/data";

export const RESUME_URL = "/Razim_Manzoor_MBA_AI_Analytics.pdf";
export const WHATSAPP_URL = `https://wa.me/${USER_DATA.contact.phone.replace(/\D/g, "")}`;

export function whatsappDraft(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function hiringWhatsappDraft(context?: string) {
  const intro = context
    ? `Hi Razim, I saw your ${context} on razim.work and would like to discuss a role in Dubai.`
    : "Hi Razim, I reviewed your portfolio (razim.work) and would like to discuss a role in Dubai.";
  return whatsappDraft(intro);
}

export function emailDraft(message: string, subject = "Project inquiry") {
  return `mailto:${USER_DATA.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
