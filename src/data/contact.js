export const contactEmail = "Charbel.21nasr@icloud.com";
export const whatsappNumber = "+961 3 008 457";
export const location = "Lebanon";
export const socialLinks = [];

export function whatsappLink(topic) {
  const message = topic
    ? `Hello Nasr Digital, I'd like to discuss ${topic} for my business.`
    : "Hello Nasr Digital, I'd like to discuss a project for my business.";
  return "https://wa.me/9613008457?text=" + encodeURIComponent(message);
}

export const whatsappUrl = whatsappLink();
