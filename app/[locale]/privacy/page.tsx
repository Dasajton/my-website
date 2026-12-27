import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/site/page-header";
import { Shell } from "@/components/site/shell";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/privacy";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "nav" });
  return pageMetadata({ locale, path, title: t("privacy") });
}

export default async function PrivacyPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "nav" });
  const isDE = locale === "de";

  return (
    <Shell locale={locale} path={path} footerClassName="bg-page">
      <PageHeader>
        <h1 className="heading-1 text-[clamp(42px,7vw,88px)]">{t("privacy")}</h1>
      </PageHeader>
      <div className="bg-page">
        <div className="wrap pt-4 pb-24">
          <div className="max-w-[38em] space-y-10">
          {/* Allgemein */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE ? "Allgemeine Hinweise" : "General Information"}
            </h2>
            <p>
              {isDE
                ? "Die folgenden Hinweise geben einen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können."
                : "The following information provides an overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to identify you personally."}
            </p>
          </section>

          {/* Verantwortlicher */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE
                ? "Verantwortlicher für die Datenverarbeitung"
                : "Controller for data processing"}
            </h2>
            <p>
              David Sajitz
              <br />
              E-Mail: davidsajitz@gmail.com
            </p>
          </section>

          {/* Hosting */}
          <section>
            <h2 className="heading-3 mb-3">
              Hosting
            </h2>
            <p>
              {isDE
                ? "Diese Website wird auf einem Virtual Private Server (VPS) bei STRATO gehostet. Bei Ihrem Besuch werden automatisch Informationen in sogenannten Server-Log-Dateien gespeichert, die Ihr Browser automatisch übermittelt. Dies sind:"
                : "This website is hosted on a Virtual Private Server (VPS) at STRATO. When you visit, information is automatically stored in so-called server log files, which your browser automatically transmits. These are:"}
            </p>
            <ul className="ml-6 mt-2 list-disc space-y-1">
              <li>
                {isDE
                  ? "Browsertyp und Browserversion"
                  : "Browser type and version"}
              </li>
              <li>
                {isDE
                  ? "Verwendetes Betriebssystem"
                  : "Operating system used"}
              </li>
              <li>Referrer URL</li>
              <li>
                {isDE
                  ? "Hostname des zugreifenden Rechners"
                  : "Hostname of the accessing computer"}
              </li>
              <li>
                {isDE
                  ? "Uhrzeit der Serveranfrage"
                  : "Time of the server request"}
              </li>
              <li>
                {isDE ? "IP-Adresse" : "IP address"}
              </li>
            </ul>
            <p className="mt-2">
              {isDE
                ? "Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien Darstellung und der Optimierung seiner Website."
                : "This data is collected on the basis of Art. 6(1)(f) GDPR. The website operator has a legitimate interest in the technically error-free presentation and optimization of his website."}
            </p>
          </section>

          {/* Analytics */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE ? "Webanalyse" : "Web Analytics"}
            </h2>
            <p>
              {isDE
                ? "Diese Website verwendet Umami, eine datenschutzfreundliche, selbst gehostete Webanalyse-Lösung. Umami verwendet keine Cookies und erfasst keine personenbezogenen Daten. Die erhobenen Daten sind vollständig anonymisiert und dienen ausschließlich der statistischen Auswertung der Websitenutzung."
                : "This website uses Umami, a privacy-friendly, self-hosted web analytics solution. Umami does not use cookies and does not collect any personal data. The data collected is fully anonymized and is used exclusively for statistical evaluation of website usage."}
            </p>
            <p className="mt-2">
              {isDE
                ? "Es werden keine Daten an Dritte übermittelt. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO."
                : "No data is transmitted to third parties. Processing is carried out on the basis of Art. 6(1)(f) GDPR."}
            </p>
          </section>

          {/* Tag- und Nachtansicht */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE ? "Tag- und Nachtansicht" : "Day and Night View"}
            </h2>
            <p>
              {isDE
                ? `Wenn Sie im Menü zwischen Tag- und Nachtansicht wechseln, speichert Ihr Browser diese Wahl auf Ihrem Gerät (Local Storage, Eintrag \u201Eansicht\u201C), damit sie beim nächsten Besuch erhalten bleibt. Die Wahl wird nicht an mich oder an Dritte übertragen. Sie können den Eintrag jederzeit löschen, indem Sie die Websitedaten in Ihrem Browser entfernen. Die Speicherung erfolgt auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG.`
                : `If you switch between day and night view in the menu, your browser stores this choice on your device (local storage, entry "ansicht") so that it is kept for your next visit. The choice is not transmitted to me or to third parties. You can delete the entry at any time by clearing the website data in your browser. The storage is based on Section 25(2) No. 2 TDDDG.`}
            </p>
          </section>

          {/* Demo des KPI-Dashboards */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE ? "Demo des KPI-Dashboards" : "KPI Dashboard Demo"}
            </h2>
            <p>
              {isDE
                ? "Die Demo unter dashboard.davidsajitz.de läuft auf demselben Server. Sie können sie ohne Namen und E-Mail-Adresse nutzen. Beim Start speichert Ihr Browser die Anmeldung auf Ihrem Gerät (Local Storage), damit Sie in Ihrem Bereich bleiben. Dashboards und Einstellungen, die Sie dort anlegen, liegen auf dem Server. Ihr Bereich läuft nach einem Tag ab und wird danach geleert. Zur Demo-Sitzung werden weder IP-Adresse noch Gerät gespeichert. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, die Speicherung auf Ihrem Gerät auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG."
                : "The demo at dashboard.davidsajitz.de runs on the same server. You can use it without giving a name or email address. When you start it, your browser stores the login on your device (local storage) so that you stay in your area. Dashboards and settings you create there are kept on the server. Your area expires after one day and is then cleared. Neither your IP address nor your device is stored with the demo session. Processing is based on Art. 6(1)(f) GDPR, storage on your device on Section 25(2) No. 2 TDDDG."}
            </p>
          </section>

          {/* SSL/TLS */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE ? "SSL/TLS-Verschlüsselung" : "SSL/TLS Encryption"}
            </h2>
            <p>
              {isDE
                ? `Diese Seite nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von \u201Ehttp://\u201C auf \u201Ehttps://\u201C wechselt.`
                : `This site uses SSL/TLS encryption for security reasons. You can recognize an encrypted connection by the fact that the address bar of the browser changes from "http://" to "https://".`}
            </p>
          </section>

          {/* Betroffenenrechte */}
          <section>
            <h2 className="heading-3 mb-3">
              {isDE ? "Ihre Rechte" : "Your Rights"}
            </h2>
            <p>
              {isDE
                ? "Sie haben jederzeit das Recht auf Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit unter der oben angegebenen E-Mail-Adresse an mich wenden."
                : "You have the right to information about your stored personal data, its origin and recipients, and the purpose of data processing at any time, as well as the right to correction, blocking or deletion of this data. You can contact me at any time at the email address given above for this and other questions on the subject of data protection."}
            </p>
          </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}
