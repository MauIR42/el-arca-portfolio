import { Resend } from "resend";
import { listById } from "../product/products.service";
import { buildCustomerConfirmation, buildTeamNotification } from "./contact-email.templates";
import type { ContactOrderQuery } from "./contact.schemas";
import Handlebars from "handlebars";
import fs, { readFileSync } from "node:fs";

type ContactResponseData = {
    name: string;
    products: Awaited<ReturnType<typeof listById>>;
};

type ContactRequestData = {
    name: string;
    products: Awaited<ReturnType<typeof listById>>;
    email: string;
    phone: string | number;
    message: string;
};

export async function sendInquiry(query: ContactOrderQuery): Promise<void> {
  const apiKey = process.env.RESEND_KEY;
  const teamEmail = process.env.CONTACT_TEAM_EMAIL;
  if (!apiKey) throw new Error("RESEND_KEY is required");
  if (!teamEmail) throw new Error("CONTACT_TEAM_EMAIL is required");

  
  // throw new Error("Resend did not accept both wishlist emails");

  const renderContactResponse = Handlebars.compile<ContactResponseData>(
    readFileSync(
      new URL("./templates/contact-response.hbs", import.meta.url),
      "utf8",
    ),
  );

  const renderContactRequest = Handlebars.compile<ContactRequestData>(
    readFileSync(
      new URL("./templates/contact-request.hbs", import.meta.url),
      "utf8",
    ),
  );

  const products = await listById(query.products);
  const resend = new Resend(apiKey);

  const [customer, team] = await Promise.all([
    resend.emails.send({
      from: teamEmail,
      to: query.email,
      subject: "¡Hola! Recibimos tu mensaje",
      html: renderContactResponse({ name: query.name, products }),
    }),
    resend.emails.send({
      from: teamEmail,
      to: teamEmail,
      replyTo: query.email,
      subject: "¡Tenemos un nuevo posible cliente!",
      html: renderContactRequest({ name: query.name, products, email: query.email, phone: query.phone, message: query.message  }),
    }),
  ]);

  if (customer.error || team.error) {
    throw new Error("Resend did not accept both wishlist emails", {
      cause: { customer: customer.error, team: team.error },
    });
  }
}
