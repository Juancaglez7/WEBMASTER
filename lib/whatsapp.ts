const defaultMessage =
  "Hola, quiero información / reservar plaza para el Posgrado en Fisioterapia Integrativa y Abordaje Clínico del Neuroeje (by zoi spine program, Madrid presencial).";

export const getWhatsAppUrl = (customText?: string) => {
  const rawNumber = process.env.WHATSAPP_NUMBER ?? "34XXXXXXXXX";
  const number = rawNumber.replace(/\D/g, "");
  const text = encodeURIComponent(customText ?? defaultMessage);

  return `https://wa.me/${number}?text=${text}`;
};

export const ctaLabels = ["Solicita información", "Reserva tu plaza"];

export const ctaByIndex = (index = 0) => ctaLabels[index % ctaLabels.length];
