import { useEffect } from "react";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { IMPRESSUM_CONTENT } from "@/data/legal";

interface ImpressumPageProps {
  onOpenCookieSettings: () => void;
}

export function ImpressumPage({ onOpenCookieSettings }: ImpressumPageProps) {
  useEffect(() => {
    document.title = "Impressum | LABEL.31";
  }, []);

  return (
    <LegalLayout
      title={IMPRESSUM_CONTENT.title}
      footerLinkTo="/datenschutz"
      footerLinkLabel="Datenschutz →"
      onOpenCookieSettings={onOpenCookieSettings}
    >
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {IMPRESSUM_CONTENT.owner}
        <br />
        vertreten durch {IMPRESSUM_CONTENT.representative}
        <br />
        {IMPRESSUM_CONTENT.street}
        <br />
        {IMPRESSUM_CONTENT.city}
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail:{" "}
        <a href={`mailto:${IMPRESSUM_CONTENT.email}`}>
          {IMPRESSUM_CONTENT.email}
        </a>
        <br />
        Telefon: {IMPRESSUM_CONTENT.phone}
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {IMPRESSUM_CONTENT.representative}
        <br />
        {IMPRESSUM_CONTENT.street}
        <br />
        {IMPRESSUM_CONTENT.city}
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach
        den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht
        verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
        überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
        Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
        Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon
        unberührt. Eine Haftung ist erst ab dem Zeitpunkt der Kenntnis einer
        konkreten Rechtsverletzung möglich. Sobald wir von Rechtsverletzungen
        erfahren, entfernen wir die betreffenden Inhalte umgehend.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unsere Website enthält Links zu externen Websites Dritter, auf deren
        Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte ist stets
        der jeweilige Anbieter oder Betreiber verantwortlich. Die verlinkten
        Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
        geprüft, rechtswidrige Inhalte waren nicht erkennbar. Eine ständige
        Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer
        Rechtsverletzung nicht zumutbar. Sobald wir von Rechtsverletzungen
        erfahren, entfernen wir die betreffenden Links umgehend.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die Inhalte und Werke auf dieser Website, insbesondere Fotos, Videos,
        Grafiken und Texte, unterliegen dem deutschen Urheberrecht.
        Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung
        außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen
        Zustimmung von LABEL.31 bzw. der jeweiligen Urheber. Inhalte Dritter
        sind als solche gekennzeichnet. Sollten Sie dennoch auf eine
        Urheberrechtsverletzung aufmerksam werden, bitten wir um einen Hinweis
        an{" "}
        <a href={`mailto:${IMPRESSUM_CONTENT.email}`}>
          {IMPRESSUM_CONTENT.email}
        </a>
        .
      </p>
    </LegalLayout>
  );
}
