"use client";

import { Button } from "@evolum/ui/button";
import { CARE_PLACES, helpLayout, type CareContact, type HelpSection } from "../../care/contacts";
import { leaveNow } from "../../care/leave-now";

/** "Sair agora" (RF-25): replaces the current page with a neutral one. */
export function LeaveNowButton() {
  return (
    <Button variant="help" onClick={leaveNow}>
      Sair agora
    </Button>
  );
}

function ContactList({ contacts }: { contacts: CareContact[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {contacts.map((contact) => (
        <li key={contact.id} className="flex flex-col gap-2 rounded-2xl border border-line/40 bg-surface p-4">
          <p className="text-xl font-semibold">
            {contact.name} <span className="whitespace-nowrap">{contact.number}</span>
          </p>
          <p>{contact.description}</p>
          <a
            href={`tel:${contact.number}`}
            className="inline-flex min-h-touch items-center justify-center rounded-xl bg-primary px-5 py-3 text-lg font-semibold text-on-primary hover:bg-primary-strong"
          >
            Ligar para {contact.number}
          </a>
          {contact.site ? (
            <a href={contact.site.href} target="_blank" rel="noreferrer" className="inline-flex min-h-touch items-center text-primary underline underline-offset-4">
              {contact.site.label}
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * Body of the help overlay (RF-23). Static and part of the app shell: no request, no account, no pack.
 * The safety plan is read-only text; nothing on this screen is saved.
 */
export function HelpScreen({ section, onShowViolence }: { section: HelpSection | undefined; onShowViolence: () => void }) {
  const layout = helpLayout(section);
  return (
    <div className="flex flex-col gap-6 text-lg">
      {section === "violencia" ? (
        <p className="text-xl font-semibold">O que acontece com você não é culpa sua. Você não precisa perdoar ninguém para pedir ajuda.</p>
      ) : (
        <div className="flex flex-col gap-3">
          <p>Você não precisa passar por isso sozinho(a). Escolha um contato. As ligações são gratuitas.</p>
          {/* Switches to `section: violencia` in memory only: same URL, same history (RF-23 CA6). */}
          <Button variant="secondary" onClick={onShowViolence}>
            Sofro violência ou tenho medo de alguém
          </Button>
        </div>
      )}

      <ContactList contacts={layout.firstContacts} />

      {layout.violencePlaces.length > 0 ? (
        <section className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold">Onde pedir proteção</h3>
          <ul className="list-disc pl-6">
            {layout.violencePlaces.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {layout.otherContacts.length > 0 ? <ContactList contacts={layout.otherContacts} /> : null}

      <section className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold">Onde ir</h3>
        <ul className="list-disc pl-6">
          {CARE_PLACES.map((place) => (
            <li key={place}>{place}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold">Um plano para agora</h3>
        <ol className="list-decimal pl-6">
          <li>Pense em uma pessoa para quem você pode ligar.</li>
          <li>Pense em um lugar onde você fica em segurança.</li>
          <li>Afaste de perto o que poderia machucar você.</li>
        </ol>
        <p className="text-base text-muted">Nada disso fica guardado.</p>
      </section>

      <div>
        <LeaveNowButton />
      </div>
    </div>
  );
}
