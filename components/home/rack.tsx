import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { rackBlanks, rackUnits, type RackUnit } from "@/data/rack";
import styles from "./home.module.css";

export function Rack() {
  const t = useTranslations("rack");
  const locale = useLocale() as "de" | "en";

  return (
    <section id="projekte" className={styles.rackSection}>
      <h2 className="sr-only">{t("title")}</h2>
      <div className={styles.rack}>
        {rackUnits.map((unit, i) => (
          <Unit key={unit.id} unit={unit} locale={locale} open={i === 0} />
        ))}
        {rackBlanks.map((blank) => (
          <div key={blank.id} className={styles.blank}>
            {blank.label[locale]}
          </div>
        ))}
        <div className={styles.free} />
      </div>
      <div data-channel className={styles.channel} />
    </section>
  );
}

function Unit({
  unit,
  locale,
  open,
}: {
  unit: RackUnit;
  locale: "de" | "en";
  open: boolean;
}) {
  const t = useTranslations("rack");

  return (
    <details name="rack" open={open} className={styles.unit}>
      <summary className={styles.panel}>
        <span className={styles.panelText}>
          <h3 className={styles.unitName}>{unit.name}</h3>
          <span className={styles.unitSummary}>{unit.summary[locale]}</span>
        </span>
        <span data-port className={styles.port} aria-hidden="true" />
      </summary>

      <div className={styles.bay}>
        <div className={styles.story}>
          {unit.story.map((part) => (
            <div key={part.title.en}>
              <h4>{part.title[locale]}</h4>
              <p>{part.text[locale]}</p>
            </div>
          ))}
          <p className={styles.tech}>
            {t("tech")} {unit.tech}
          </p>
          <p className={styles.links}>
            {unit.links.map((link) =>
              link.href.startsWith("/") ? (
                <Link key={link.href} href={`/${locale}${link.href}`}>
                  {link.label[locale]}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label[locale]}
                </a>
              )
            )}
          </p>
        </div>

        {unit.screens && (
          <div className={styles.screens}>
            {unit.screens.map((screen) => (
              <figure key={screen.caption.en}>
                <div className={styles.phone}>
                  {screen.src ? (
                    <Image
                      src={screen.src}
                      alt={screen.caption[locale]}
                      fill
                      sizes="240px"
                    />
                  ) : (
                    <>
                      {unit.icon && (
                        <Image src={unit.icon} alt="" width={72} height={72} />
                      )}
                      <span>{t("screen_missing")}</span>
                    </>
                  )}
                </div>
                <figcaption>{screen.caption[locale]}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {unit.steps && (
          <div className={styles.route}>
            <h4>{t("steps")}</h4>
            <ol>
              {unit.steps.map((step) => (
                <li key={step.title.en}>
                  <strong>{step.title[locale]}</strong>
                  <span>{step.text[locale]}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </details>
  );
}
