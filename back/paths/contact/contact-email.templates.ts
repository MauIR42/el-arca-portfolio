import type { ContactOrderQuery } from "./contact.schemas";

type WishlistProduct = {
  name: string;
  description: string;
  image: { url: string; altText?: string | null };
};

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

function renderText(value: string) {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, "<br>");
}

function renderProductList(products: readonly WishlistProduct[]) {
  if (products.length === 0) {
    return {
      html: "<p>No se seleccionaron productos.</p>",
      text: "No se seleccionaron productos.",
    };
  }

  return {
    html: `<ul>${products.map(({ name, description, image }) => {
      const photo = /^https:\/\//i.test(image.url)
        ? `<br><img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.altText || name)}" width="160" style="max-width:100%;height:auto;">`
        : "";
      return `<li style="margin-bottom:16px;"><strong>${escapeHtml(name)}</strong><br>${renderText(description)}${photo}</li>`;
    }).join("")}</ul>`,
    text: products.map(({ name, description }) => `- ${name}\n  ${description}`).join("\n"),
  };
}

export function buildCustomerConfirmation(
  name: string,
  products: readonly WishlistProduct[],
) {
  const list = renderProductList(products);
  const confirmation = "Gracias por tu interés en nuestros productos. Recibimos tu lista de deseos y alguien de nuestro equipo se pondrá en contacto contigo usando los datos que nos compartiste.";
  const recap = "Estos son los productos que te interesan.";

  return {
    subject: "Recibimos tu lista de deseos | El Arca",
    html: `<p>Hola, ${escapeHtml(name)}:</p><p>${confirmation}</p><p>${recap}</p>${list.html}`,
    text: [`Hola, ${name}:`, confirmation, recap, list.text].join("\n\n"),
  };
}

export function buildTeamNotification(
  inquiry: ContactOrderQuery,
  products: readonly WishlistProduct[],
) {
  const list = renderProductList(products);
  const intro = "Recibimos una lista de deseos para un posible pedido. Estos son los datos de contacto de la persona que la envió.";
  const details = [
    ["Nombre", inquiry.name],
    ["Teléfono", inquiry.number],
    ["Correo electrónico", inquiry.email],
    ["Descripción de la lista de deseos", inquiry.message],
  ];

  return {
    subject: "Nueva lista de deseos | El Arca",
    html: `<p>Hola, equipo:</p><p>${intro}</p>
      ${details.map(([label, value]) => `<p><strong>${label}:</strong> ${renderText(value)}</p>`).join("")}
      <p>Productos de interés</p>${list.html}`,
    text: [
      "Hola, equipo:",
      intro,
      details.map(([label, value]) => `${label}: ${value}`).join("\n"),
      "Productos de interés",
      list.text,
    ].join("\n\n"),
  };
}
