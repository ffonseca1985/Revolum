/**
 * Scheduled job (RF-23 CA3): lists help contacts whose verification expires within 30 days. Prints a Markdown
 * issue body and exits 0; prints nothing when no contact is close to expiring. The workflow opens the issue.
 */
import { runContentCheck } from "@evolum/content";
import { contactsExpiringSoon } from "@evolum/content/domain";
import { readContent, today } from "./content-io.ts";

const WITHIN_DAYS = 30;

const { model } = runContentCheck({ content: readContent(), ui: [], today: today(), contentChanged: false });
const contacts = model.contacts?.value;
if (!contacts) throw new Error("content/care/contacts.yaml não foi lido");

const soon = contactsExpiringSoon(contacts, today(), WITHIN_DAYS);
if (soon.length > 0) {
  console.log(`Os contatos de ajuda abaixo vencem em até ${WITHIN_DAYS} dias. Reconfira cada número na fonte oficial e atualize \`verified_at\` em \`content/care/contacts.yaml\`.\n`);
  for (const contact of soon) console.log(`- **${contact.code}** (${contact.name}): vence em ${contact.expires_on}`);
}
