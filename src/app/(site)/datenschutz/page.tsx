import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { operator } from "@/config/site";
import { retention } from "@/config/retention";
import { whatsappEnabled } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Datenschutzerklärung", alternates: { canonical: "/datenschutz" } };

const P = ({ children }: { children: React.ReactNode }) => <span className="placeholder-mark">{children}</span>;

/**
 * ⚠️ ENTWURF – vor Veröffentlichung durch Datenschutzbeauftragte/Rechtsberatung prüfen lassen.
 * Inhalte spiegeln die tatsächliche technische Umsetzung dieser Anwendung wider.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Datenschutzerklärung" />
      <Container className="max-w-3xl py-12">
        <div className="mb-8 rounded-xl border border-warn-600/40 bg-warn-100 p-4 text-sm text-warn-600" role="note">
          <strong>Entwurf:</strong> Diese Datenschutzerklärung beschreibt die technische Umsetzung dieser Website, enthält Platzhalter und muss vor Veröffentlichung rechtlich geprüft werden.
        </div>
        <div className="prose-isk">
          <h2>1. Verantwortlicher</h2>
          <p>{operator.name}, {operator.street}, {operator.zipCity}, E-Mail: {operator.email}, Telefon: {operator.phone}</p>
          <p>Datenschutzbeauftragte:r: <P>[PLATZHALTER: falls benannt – Kontaktdaten; sonst Abschnitt entfernen]</P></p>

          <h2>2. Grundsätze</h2>
          <p>Wir verarbeiten so wenige Daten wie möglich. Der Immobilien-Startklar-Check und die Rechner werden <strong>vollständig in deinem Browser</strong> berechnet; deine Eingaben werden nicht übertragen, solange du keine Anfrage absendest. Wir setzen keine Werbe- oder Tracking-Cookies ein.</p>

          <h2>3. Hosting und Server-Logfiles</h2>
          <p>Die Website wird bei der Vercel Inc. (USA) gehostet, Serverstandort Frankfurt am Main. Die Datenbank betreibt die Neon Inc. (USA), ebenfalls mit Serverstandort Frankfurt am Main. <P>[PLATZHALTER: Auftragsverarbeitungsverträge abschließen und Garantie für Drittlandübermittlung angeben, z. B. EU-US Data Privacy Framework oder Standardvertragsklauseln]</P> Beim Aufruf werden technisch notwendige Daten (u. a. IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser) in Server-Logs verarbeitet, um die Website auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). Speicherdauer: <P>[PLATZHALTER: laut Hoster]</P>.</p>
          <p>Zum Schutz vor Missbrauch (Rate-Limiting, Spam-Schutz) speichern wir IP-Adressen ausschließlich als gesalzenen, gekürzten Hashwert für maximal {retention.rateLimitDays} Tage.</p>

          <h2>4. Cookies und lokale Speicherung</h2>
          <p>Wir verwenden nur technisch erforderliche Speicherungen (§ 25 Abs. 2 Nr. 2 TDDDG):</p>
          <ul>
            <li><strong>isk_chat</strong> (Cookie, max. 30 Tage): ordnet deine Nachrichten dem KI-Chatverlauf zu – wird nur gesetzt, wenn du den Assistenten nutzt.</li>
            <li><strong>isk_session</strong> (Cookie, 8 Stunden): Anmeldung im internen Bereich – nur für Mitarbeitende.</li>
            <li><strong>sessionStorage</strong> (bis zum Schließen des Tabs): Kampagnenparameter (utm_*) zur Zuordnung der Anfragequelle und dein Hinweis-Bestätigungsstatus im Chat.</li>
          </ul>

          <h2>5. Kontakt- und Terminanfragen</h2>
          <p>Wenn du eine Anfrage sendest, verarbeiten wir Vorname, E-Mail-Adresse, optional Telefonnummer, gewünschten Kontaktweg, bevorzugte Gesprächszeit, ggf. deine Nachricht und die Quelle der Anfrage (z. B. „Check“, Kampagnenparameter). Zweck: Bearbeitung deiner Anfrage und Vorbereitung eines Erstgesprächs. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen auf deine Anfrage) sowie deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die wir mit Zeitstempel, Textversion und Prüfsumme des Einwilligungstextes protokollieren.</p>
          <p><strong>Check-Angaben</strong> werden nur übermittelt und gespeichert, wenn du dies separat ankreuzt (Art. 6 Abs. 1 lit. a DSGVO). Widerruf jederzeit über deinen persönlichen Link oder unter <a href="/widerruf">/widerruf</a>.</p>
          <p><strong>Speicherdauer:</strong> Anfragen ohne weitere Aktivität werden nach {retention.leadInactiveDays} Tagen automatisch gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Nach Widerruf bzw. Rückzug der Anfrage löschen wir sofort.</p>

          <h3>Anfragen per Direktnachricht oder Telefon</h3>
          <p>Schreibst du uns über eine Direktnachricht in sozialen Netzwerken (z. B. Instagram, TikTok){whatsappEnabled ? ", per WhatsApp" : ""} oder rufst an, übernehmen wir die für deine Anfrage nötigen Angaben (Vorname, Kontaktweg, Telefonnummer bzw. E-Mail-Adresse, Anliegen) in unser Anfragesystem, um dir zu antworten und ein Erstgespräch vorzubereiten (Art. 6 Abs. 1 lit. b DSGVO). Dabei speichern wir, wann und über welchen Kanal du Kontakt aufgenommen hast. Es gelten dieselben Speicherfristen und Rechte wie bei Anfragen über die Website; mit der ersten Antwort erhältst du einen persönlichen Link für Auskunft, Widerruf und Löschung.</p>
          {whatsappEnabled ? (
            <>
              <h3 id="whatsapp">Kontakt per WhatsApp</h3>
              <p>Wir bieten die Kontaktaufnahme über WhatsApp Business an. Anbieter ist die WhatsApp Ireland Limited (Irland), ein Unternehmen der Meta-Gruppe; eine Übermittlung von Daten in die USA ist möglich. <P>[PLATZHALTER: Grundlage der Drittlandübermittlung (z. B. EU-US Data Privacy Framework) prüfen und eintragen]</P> Der WhatsApp-Link auf dieser Website wird erst nach einem Hinweis und deinem Klick geöffnet. Nutzt du WhatsApp, verarbeitet WhatsApp u. a. deine Telefonnummer, Metadaten und die Nachrichteninhalte; Nachrichten sind Ende-zu-Ende-verschlüsselt. Bitte sende uns über WhatsApp keine sensiblen Finanzunterlagen. Rechtsgrundlage ist deine Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Wir nutzen WhatsApp Business ohne Synchronisierung unseres Adressbuchs. <P>[PLATZHALTER: Einstellungen am Gerät entsprechend umsetzen und Formulierung rechtlich prüfen]</P></p>
            </>
          ) : null}

          <h2>6. E-Mail-Informationen (optional, Double-Opt-in)</h2>
          <p>Nur wenn du das optionale Häkchen setzt und den Bestätigungslink anklickst, senden wir dir gelegentlich Informationen (Art. 6 Abs. 1 lit. a DSGVO). Nicht bestätigte Anmeldungen werden nach {retention.pendingDoiDays} Tagen gelöscht. Abmeldung jederzeit.</p>
          <p>E-Mail-Versand über: Google (Gmail). <P>[PLATZHALTER: Für geschäftliche Nutzung ist ein Auftragsverarbeitungsvertrag nötig – mit privatem Gmail nicht möglich, mit Google Workspace schon. Anbieter, Vertragsgesellschaft und Drittlandübermittlung nach Entscheidung eintragen]</P></p>

          <h2 id="ki-assistent">7. KI-Assistent</h2>
          <p>Der Chat-Assistent nutzt das KI-Modell Claude der Anthropic, PBC (USA) bzw. <P>[PLATZHALTER: zuständige Anthropic-Vertragsgesellschaft lt. Vertrag]</P>. Deine Chatnachrichten werden zur Erzeugung der Antwort an Anthropic übermittelt. Rechtsgrundlage: Art. 6 Abs. 1 lit. b bzw. f DSGVO (Beantwortung deiner Anfrage). Drittlandübermittlung: <P>[PLATZHALTER: Garantien prüfen – z. B. EU-U.S. Data Privacy Framework-Zertifizierung bzw. Standardvertragsklauseln; AVV/DPA mit Anthropic abschließen; Aufbewahrungsfristen bei Anthropic laut Vertrag angeben]</P>.</p>
          <p>Wir speichern den Chatverlauf zur Fortführung des Gesprächs für maximal {retention.chatDays} Tage nach der letzten Nutzung. Über „Verlauf löschen“ kannst du ihn jederzeit sofort löschen. Bitte gib im Chat keine persönlichen Daten ein. Der Assistent trifft keine automatisierten Entscheidungen im Sinne von Art. 22 DSGVO.</p>

          <h2 id="terminbuchung">8. Terminbuchung (Cal.com)</h2>
          <p>Für die Online-Terminbuchung nutzen wir Cal.com <P>[PLATZHALTER: Anbieter, Sitz, AVV, Drittlandtransfer]</P>. Der Kalender wird erst geladen, wenn du auf „Kalender laden“ klickst. Dabei werden Daten (u. a. IP-Adresse) an Cal.com übertragen; bei einer Buchung zusätzlich deine dort eingegebenen Daten. Rechtsgrundlage: Art. 6 Abs. 1 lit. a und b DSGVO. Buchungsdaten werden per Webhook in unser Anfragesystem übernommen.</p>

          <h2>9. Reichweitenmessung</h2>
          <p><P>[PLATZHALTER: Nur falls aktiviert – cookieloses Analytics-Tool (z. B. Plausible/Umami), Anbieter, AVV, Rechtsgrundlage. Andernfalls: „Wir setzen keine Reichweitenmessung ein.“]</P></p>

          <h2>10. Empfänger</h2>
          <p>Deine Daten werden nur an die oben genannten Dienstleister (Auftragsverarbeiter) weitergegeben. <P>[PLATZHALTER: Prüfen und ggf. angeben, ob/wann Daten im Rahmen einer späteren Beratung an Produktpartner oder die tecis Finanzdienstleistungen AG übermittelt werden – nur mit gesonderter Rechtsgrundlage]</P></p>

          <h2>11. Deine Rechte</h2>
          <p>Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch (Art. 21) und Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO). Wende dich dazu an die oben genannte Adresse oder nutze <a href="/widerruf">/widerruf</a> – dort kannst du deine gespeicherten Daten mit deinem persönlichen Link auch direkt als Datei herunterladen.</p>
          <p>Du hast das Recht, dich bei einer Aufsichtsbehörde zu beschweren, z. B. beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit.</p>

          <h2>12. Stand</h2>
          <p>Stand: <P>[PLATZHALTER: Datum nach rechtlicher Prüfung]</P></p>
        </div>
      </Container>
    </>
  );
}
