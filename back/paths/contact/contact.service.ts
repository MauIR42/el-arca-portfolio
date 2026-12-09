import { Resend } from "resend";
import { listById } from "../product/products.service";
import { buildCustomerConfirmation, buildTeamNotification } from "./contact-email.templates";
import type { ContactOrderQuery } from "./contact.schemas";
import Handlebars from "handlebars";
import fs, { readFileSync } from "node:fs";

const sender = "Claudia.isabel@contact.manualidades-el-arca.com";
type ContactResponseData = {
    name: string;
    products: Awaited<ReturnType<typeof listById>>;
  };
export async function sendInquiry(query: ContactOrderQuery) {
  const apiKey = process.env.RESEND_KEY;
  const teamEmail = process.env.CONTACT_TEAM_EMAIL;
  if (!apiKey) throw new Error("RESEND_KEY is required");
  if (!teamEmail) throw new Error("CONTACT_TEAM_EMAIL is required");

  

  const renderContactResponse = Handlebars.compile<ContactResponseData>(
    readFileSync(
      new URL("./templates/contact-response.hbs", import.meta.url),
      "utf8",
    ),
  );

  const products = await listById(query.products);
  const resend = new Resend(apiKey);
  let response = renderContactResponse({ name: query.name, products });

  fs.writeFile(new URL('./templates/test.html', import.meta.url), response, err => {
    if (err) {
      console.error(err);
    } else {
      // file written successfully
      console.log(200)
    }
  });




  // const [customer, team] = await Promise.all([
  //   resend.emails.send({
  //     from: sender,
  //     to: query.email,
  //     subject: "¡Hola! Recibimos tu mensaje",
  //     html: renderContactResponse({ name: query.name, products }),
  //     // ...buildCustomerConfirmation(query.name, products),
  //   }),
  //   resend.emails.send({
  //     from: sender,
  //     to: teamEmail,
  //     replyTo: query.email,
  //     subject: "¡Tenemos un nuevo posible cliente!",
  //     html: renderContactResponse({ name: query.name, products }),
  //   }),
  // ]);

  // if (customer.error || team.error) {
  //   throw new Error("Resend did not accept both wishlist emails", {
  //     cause: { customer: customer.error, team: team.error },
  //   });
  // }
}
