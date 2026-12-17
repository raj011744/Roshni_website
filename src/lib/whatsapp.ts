import { ARTIST_WHATSAPP_NUMBER } from "./config";

/** Build a wa.me URL with a prefilled message. */
export function whatsappUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${ARTIST_WHATSAPP_NUMBER}?text=${encoded}`;
}

export const WA_MESSAGES = {
  general:
    "Hello Roshani! I found Art Planet online and would like to discuss a creative project with you.",
  painting:
    "Hello Roshani! I am interested in commissioning a customized painting. Could you please share the available options and pricing?",
  mural:
    "Hello Roshani! I am interested in a wall painting/mural project. I would like to discuss my requirements.",
  resin:
    "Hello Roshani! I am interested in customized resin art. Could you share the available designs and customization options?",
  portrait:
    "Hello Roshani! I would like to commission a portrait painting. Could we discuss the details?",
  rangoli:
    "Hello Roshani! I am interested in booking a designer rangoli / large-scale floor art project.",
  gifting:
    "Hello Roshani! I am looking for a customized gift/hamper for a special occasion.",
  mehndi:
    "Hello Roshani! I would like to enquire about bridal mehndi services for my occasion.",
  makeup:
    "Hello Roshani! I would like to enquire about makeup services for my occasion.",
  wedding:
    "Hello Roshani! I am planning a wedding/festival celebration and would love to discuss creative services with Art Planet.",
  commission:
    "Hello Roshani! I would like to discuss a custom art commission. Here are my project details:",
  artworkEnquiry: (title: string) =>
    `Hello Roshani! I saw the artwork "${title}" on the Art Planet website and would love to discuss something similar.`,
} as const;

export type CommissionFormData = {
  fullName: string;
  whatsapp: string;
  email?: string;
  category: string;
  description: string;
  dimensions?: string;
  budget?: string;
  completionDate?: string;
};

export function formatCommissionMessage(data: CommissionFormData): string {
  const lines = [
    WA_MESSAGES.commission,
    "",
    `Name: ${data.fullName}`,
    `WhatsApp: ${data.whatsapp}`,
  ];
  if (data.email) lines.push(`Email: ${data.email}`);
  lines.push(`Category: ${data.category}`);
  lines.push(`Idea: ${data.description}`);
  if (data.dimensions) lines.push(`Preferred size: ${data.dimensions}`);
  if (data.budget) lines.push(`Budget range: ${data.budget}`);
  if (data.completionDate) lines.push(`Needed by: ${data.completionDate}`);
  lines.push(
    "",
    "(I will attach any reference images directly in this WhatsApp chat.)",
  );
  return lines.join("\n");
}
