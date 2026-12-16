import { useEffect } from "react";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { IMPRESSUM_CONTENT } from "@/data/legal";

interface DatenschutzPageProps {
  onOpenCookieSettings: () => void;
}

export function DatenschutzPage({ onOpenCookieSettings }: DatenschutzPageProps) {
  useEffect(() => {
    document.title = "Datenschutzerklärung | LABEL.31";
  }, []);

  return (
    <LegalLayout
      title="Datenschutz"
      footerLinkTo="/"
      footerLinkLabel="← Zur Startseite"
      onOpenCookieSettings={onOpenCookieSettings}
    >
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der
        Datenschutz-Grundverordnung (DSGVO) ist:
      </p>
      <p>
        {IMPRESSUM_CONTENT.owner}
        <br />
        {IMPRESSUM_CONTENT.representative}
        <br />
        {IMPRESSUM_CONTENT.street}
        <br />
        {IMPRESSUM_CONTENT.city}
        <br />
        E-Mail:{" "}
        <a href={`mailto:${IMPRESSUM_CONTENT.email}`}>
          {IMPRESSUM_CONTENT.email}
        </a>
        <br />
        Telefon: {IMPRESSUM_CONTENT.phone}
      </p>

      <h2>2. Überblick und Rechtsgrundlagen</h2>
      <p>
        Wir verarbeiten personenbezogene Daten nur, soweit dies für den Betrieb
        dieser Website, die Beantwortung von Anfragen oder mit Ihrer Einwilligung
        erforderlich ist. Rechtsgrundlagen sind insbesondere:
      </p>
      <ul>
        <li>Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)</li>
        <li>Art. 6 Abs. 1 lit. b DSGVO (Vertrag oder vorvertragliche Maßnahmen)</li>
        <li>Art. 6 Abs. 1 lit. c DSGVO (rechtliche Verpflichtung)</li>
        <li>Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)</li>
      </ul>
      <p>
        Das Speichern von Informationen auf Ihrem Endgerät oder der Zugriff
        darauf (z. B. Cookies) erfolgt nach § 25 Abs. 1 TDDDG nur mit Ihrer
        Einwilligung, es sei denn, es ist für den von Ihnen gewünschten Dienst
        unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
      </p>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei Webflow, Inc., 398 11th Street, 2nd Floor, San
        Francisco, CA 94103, USA gehostet. Beim Aufruf der Website verarbeitet
        Webflow technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit des
        Zugriffs, aufgerufene Seite, Referrer-URL sowie Browser- und
        Betriebssysteminformationen (Server-Logfiles). Bilder, Videos, Schriften
        und Skripte werden über das Content Delivery Network von Webflow
        ausgeliefert.
      </p>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
        Unser berechtigtes Interesse liegt in einer sicheren, schnellen und
        stabilen Bereitstellung der Website. Mit Webflow besteht ein Vertrag zur
        Auftragsverarbeitung (Art. 28 DSGVO). Webflow ist unter dem EU-U.S.
        Data Privacy Framework zertifiziert. Weitere Informationen:{" "}
        <a
          href="https://webflow.com/legal/eu-privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          webflow.com/legal/eu-privacy-policy
        </a>
      </p>

      <h2>4. Externe Skript-Bibliotheken</h2>
      <p>
        Für Animationen und das Scroll-Verhalten laden wir Programmbibliotheken
        (GSAP, ScrollTrigger, Lenis) über die Content Delivery Networks cdnjs
        (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA) und
        jsDelivr. Dabei wird Ihre IP-Adresse technisch bedingt an den jeweiligen
        Anbieter übertragen. Es werden keine Cookies gesetzt.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
        Interesse liegt in einer schnellen und zuverlässigen Auslieferung der
        Website. Cloudflare ist unter dem EU-U.S. Data Privacy Framework
        zertifiziert. Datenschutzhinweise:{" "}
        <a
          href="https://www.cloudflare.com/privacypolicy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          cloudflare.com/privacypolicy
        </a>{" "}
        und{" "}
        <a
          href="https://www.jsdelivr.com/terms/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          jsdelivr.com/terms/privacy-policy
        </a>
      </p>

      <h2>5. Schriftarten</h2>
      <p>
        Die auf dieser Website verwendeten Schriftarten sind lokal eingebunden
        und werden über unseren Hosting-Anbieter ausgeliefert. Es findet keine
        Verbindung zu Servern von Google oder anderen Schriftanbietern statt.
      </p>

      <h2>6. Einwilligungs-Banner</h2>
      <p>
        Beim ersten Besuch fragen wir über ein Banner, ob Sie Statistik- und
        Marketing-Diensten zustimmen. Ihre Auswahl (Statistik ja/nein, Marketing
        ja/nein, Zeitpunkt der Auswahl) speichern wir im lokalen Speicher Ihres
        Browsers (localStorage, Eintrag „l31_consent“), damit das Banner nicht
        bei jedem Besuch erneut erscheint und wir Ihre Entscheidung nachweisen
        können. Diese Information wird nicht an uns oder Dritte übertragen.
      </p>
      <p>
        Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG sowie Art. 6 Abs. 1 lit. c
        DSGVO in Verbindung mit Art. 7 Abs. 1 DSGVO (Nachweispflicht). Sie
        können Ihre Auswahl jederzeit über den Link „Cookie-Einstellungen“ im
        Footer der Startseite ändern oder widerrufen. Der Eintrag bleibt
        gespeichert, bis Sie ihn über die Browser-Einstellungen löschen.
      </p>

      <h2>7. Google Tag Manager</h2>
      <p>
        Wir nutzen den Google Tag Manager der Google Ireland Limited, Gordon
        House, Barrow Street, Dublin 4, Irland. Der Tag Manager ist ein
        Werkzeug, mit dem wir weitere Dienste (z. B. Google Analytics oder das
        Meta-Pixel) steuern. Er setzt selbst keine Cookies und wertet keine
        Nutzungsdaten aus. Beim Laden wird jedoch Ihre IP-Adresse an Google
        übertragen, dabei kann eine Übermittlung in die USA nicht ausgeschlossen
        werden.
      </p>
      <p>
        Die im Tag Manager hinterlegten Statistik- und Marketing-Dienste werden
        erst ausgelöst, wenn Sie im Banner eingewilligt haben (Google Consent
        Mode). Rechtsgrundlage für den Einsatz des Tag Managers ist Art. 6 Abs. 1
        lit. f DSGVO. Unser berechtigtes Interesse liegt in einer einfachen und
        datenschutzkonformen Verwaltung der eingesetzten Dienste. Google ist
        unter dem EU-U.S. Data Privacy Framework zertifiziert.
        Datenschutzerklärung:{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          policies.google.com/privacy
        </a>
      </p>

      <h2>8. Google Analytics 4</h2>
      <p>
        Mit Ihrer Einwilligung nutzen wir Google Analytics 4 der Google Ireland
        Limited (Anschrift siehe oben), um die Nutzung unserer Website
        statistisch auszuwerten und sie zu verbessern. Dabei werden unter
        anderem aufgerufene Seiten, Verweildauer, Herkunft des Besuchs
        (Referrer), ungefährer Standort, Geräte- und Browserinformationen sowie
        Interaktionen erfasst. IP-Adressen werden in Google Analytics 4 nicht
        gespeichert.
      </p>
      <p>
        Google Analytics setzt Cookies (z. B. „_ga“, „_ga_&lt;ID&gt;“) mit
        einer Laufzeit von bis zu 2 Jahren. Die Daten werden nach spätestens 14
        Monaten gelöscht. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs.
        1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Sie können Ihre Einwilligung
        jederzeit mit Wirkung für die Zukunft widerrufen. Eine Übermittlung in
        die USA erfolgt auf Grundlage des EU-U.S. Data Privacy Framework.
      </p>

      <h2>9. Meta-Pixel</h2>
      <p>
        Mit Ihrer Einwilligung nutzen wir das Meta-Pixel der Meta Platforms
        Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland. Damit können
        wir messen, wie Besucher auf unsere Werbung bei Instagram und Facebook
        reagieren, und Zielgruppen für Anzeigen bilden. Dabei werden unter
        anderem Ihre IP-Adresse, Browser-Informationen, aufgerufene Seiten und
        Interaktionen an Meta übertragen. Meta kann diese Daten mit Ihrem
        Instagram- oder Facebook-Konto verknüpfen.
      </p>
      <p>
        Das Meta-Pixel setzt Cookies (z. B. „_fbp“) mit einer Laufzeit von bis
        zu 90 Tagen. Für die Erhebung und Übermittlung der Daten sind wir
        gemeinsam mit Meta verantwortlich (Art. 26 DSGVO). Die weitere
        Verarbeitung erfolgt in alleiniger Verantwortung von Meta.
        Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO
        und § 25 Abs. 1 TDDDG, die Sie jederzeit widerrufen können. Meta ist
        unter dem EU-U.S. Data Privacy Framework zertifiziert.
        Datenschutzerklärung:{" "}
        <a
          href="https://www.facebook.com/privacy/policy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          facebook.com/privacy/policy
        </a>
      </p>

      <h2>10. Kontaktformular</h2>
      <p>
        Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir Ihren
        Namen, Ihre E-Mail-Adresse, den gewählten Betreff und Ihre Nachricht, um
        Ihre Anfrage zu beantworten. Die Angaben werden über Webflow (siehe
        Abschnitt 3) übermittelt, dort gespeichert und uns per E-Mail
        weitergeleitet.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage auf
        einen Vertrag abzielt (z. B. Booking), ansonsten Art. 6 Abs. 1 lit. f
        DSGVO. Unser berechtigtes Interesse liegt in der Beantwortung Ihrer
        Anfrage. Wir löschen die Daten, sobald Ihre Anfrage abschließend
        bearbeitet ist, spätestens nach 6 Monaten, sofern keine gesetzlichen
        Aufbewahrungspflichten bestehen.
      </p>

      <h2>11. Ticketverkauf</h2>
      <p>
        Tickets für unsere Veranstaltungen verkaufen wir über ticket.io der
        Ticket.io GmbH, Göhrener Str. 3, 10437 Berlin. Auf unserer Website
        befinden sich lediglich Links zum Ticketshop. Erst wenn Sie einen
        solchen Link anklicken, werden Sie zu ticket.io weitergeleitet. Für die
        Verarbeitung Ihrer Daten beim Ticketkauf ist ticket.io verantwortlich.
        Datenschutzerklärung:{" "}
        <a
          href="https://www.ticket.io/datenschutz"
          target="_blank"
          rel="noopener noreferrer"
        >
          ticket.io/datenschutz
        </a>
      </p>

      <h2>12. Instagram</h2>
      <p>
        Auf unserer Website verlinken wir auf unser Instagram-Profil. Es handelt
        sich um einen einfachen Link, es werden keine Inhalte von Instagram
        eingebettet. Daten werden erst übertragen, wenn Sie den Link anklicken
        und zu Instagram (Meta Platforms Ireland Limited) wechseln. Dort gilt
        die Datenschutzerklärung von Meta.
      </p>

      <h2>13. Übermittlung in Drittländer</h2>
      <p>
        Einige der genannten Anbieter haben ihren Sitz in den USA oder
        verarbeiten Daten dort. Für die USA besteht ein Angemessenheitsbeschluss
        der EU-Kommission für Unternehmen, die unter dem EU-U.S. Data Privacy
        Framework zertifiziert sind. Soweit ein Anbieter nicht zertifiziert ist,
        erfolgt die Übermittlung auf Grundlage von EU-Standardvertragsklauseln
        (Art. 46 Abs. 2 lit. c DSGVO).
      </p>

      <h2>14. Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>
          Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7
          Abs. 3 DSGVO)
        </li>
      </ul>
      <p>
        <strong>Widerspruchsrecht:</strong> Soweit wir Daten auf Grundlage eines
        berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, können
        Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
        jederzeit Widerspruch einlegen (Art. 21 DSGVO).
      </p>
      <p>
        Für alle Anliegen genügt eine E-Mail an{" "}
        <a href={`mailto:${IMPRESSUM_CONTENT.email}`}>
          {IMPRESSUM_CONTENT.email}
        </a>
        . Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde
        beschweren. Für uns zuständig ist der Hessische Beauftragte für
        Datenschutz und Informationsfreiheit, Gustav-Stresemann-Ring 1, 65189
        Wiesbaden.
      </p>

      <h2>15. SSL-/TLS-Verschlüsselung</h2>
      <p>
        Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw.
        TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an
        „https://“ und dem Schloss-Symbol in der Adresszeile Ihres Browsers.
        Daten, die Sie an uns übermitteln, können so nicht von Dritten
        mitgelesen werden.
      </p>

      <h2>16. Änderungen</h2>
      <p>
        Wir passen diese Datenschutzerklärung an, wenn sich die Website oder die
        Rechtslage ändert. Es gilt die jeweils hier veröffentlichte Fassung.
      </p>
    </LegalLayout>
  );
}
