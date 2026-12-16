import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { operator } from "@/config/site";

export const metadata: Metadata = { title: "Impressum", robots: { index: true, follow: true }, alternates: { canonical: "/impressum" } };

/**
 * ⚠️ VORLAGE MIT PLATZHALTERN – vor Veröffentlichung vollständig ausfüllen und rechtlich prüfen
 * (§ 5 DDG, § 18 MStV, § 15 VersVermV / Erstinformation, § 34d/§ 34i/§ 34f GewO, VSBG).
 */
export default function ImprintPage() {
  return (
    <>
      <PageHero title="Impressum" />
      <Container className="max-w-3xl py-12">
        <div className="mb-8 rounded-xl border border-warn-600/40 bg-warn-100 p-4 text-sm text-warn-600" role="note">
          <strong>Entwurf:</strong> Diese Seite enthält Platzhalter und ist noch nicht rechtlich geprüft. Veröffentlichung erst nach Prüfung und Freigabe.
        </div>
        <div className="prose-isk">
          <h2>Angaben gemäß § 5 DDG</h2>
          <p>{operator.name}<br />{operator.businessDescription}<br />{operator.street}<br />{operator.zipCity}</p>
          <h3>Kontakt</h3>
          <p>Telefon: {operator.phone}<br />E-Mail: {operator.email}</p>
          <h3>Umsatzsteuer-ID</h3>
          <p>{operator.vatId}</p>

          <h2>Angaben zur Vermittlertätigkeit</h2>
          <ul>
            {operator.permits.map((p) => (
              <li key={p.label}>{p.label} – Registrierungsnummer: {p.registerNo}</li>
            ))}
          </ul>
          <p>Erlaubnis- und Aufsichtsbehörde: {operator.permitAuthority}</p>
          <p>Registrierung: {operator.register}</p>
          <p>Berufsrechtliche Regelungen: § 34d GewO, §§ 59–68 VVG, VersVermV; ggf. § 34i GewO, ImmVermV; ggf. § 34f GewO, FinVermV. Einsehbar u. a. unter www.gesetze-im-internet.de. <span className="placeholder-mark">[PLATZHALTER: Liste an tatsächlich erteilte Erlaubnisse anpassen]</span></p>
          <p>Beteiligungen: <span className="placeholder-mark">[PLATZHALTER: Angabe zu direkten/indirekten Beteiligungen über 10 % an Versicherungsunternehmen bzw. von Versicherungsunternehmen am Vermittler – oder „keine“]</span></p>
          <p>{operator.affiliationNotice}</p>

          <h2>Schlichtungsstellen</h2>
          <p><span className="placeholder-mark">[PLATZHALTER: Zuständige Schlichtungsstellen für die tatsächlich ausgeübten Tätigkeiten angeben (z. B. Versicherungsombudsmann e. V. und Ombudsmann Private Kranken- und Pflegeversicherung für Versicherungsvermittlung) – Anschriften aktuell prüfen]</span></p>
          <p>Verbraucherstreitbeilegung (§ 36 VSBG): <span className="placeholder-mark">[PLATZHALTER: Erklärung, ob Bereitschaft/Verpflichtung zur Teilnahme an Streitbeilegungsverfahren besteht]</span></p>

          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>{operator.responsibleForContent}</p>

          <h2>Haftung für Inhalte und Rechenbeispiele</h2>
          <p>Die Inhalte dieser Website dienen der allgemeinen Information. Alle Rechner und Auswertungen sind unverbindliche Beispielrechnungen auf Basis von Nutzerangaben und konfigurierten Annahmen. Sie stellen keine Finanzierungszusage, keine Kreditwürdigkeitsprüfung und keine Anlage-, Rechts- oder Steuerberatung dar.</p>

          <h2>Hinweis zum KI-Assistenten</h2>
          <p>Der Chat-Assistent auf dieser Website ist ein KI-System (Claude, Anthropic). Er liefert allgemeine Informationen und kann Fehler machen. Er trifft keine Kreditentscheidungen und vermittelt keine Produkte.</p>

          <h2>Bildnachweise</h2>
          <p>Logo und Illustrationen: eigene Gestaltung. <span className="placeholder-mark">[PLATZHALTER: Nachweise für später eingesetzte Fotos ergänzen]</span></p>
        </div>
      </Container>
    </>
  );
}
