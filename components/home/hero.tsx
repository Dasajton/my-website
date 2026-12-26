import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { contactEmail } from "@/data/social";
import styles from "./home.module.css";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h1 className={styles.headline}>
          {t.rich("title", {
            // Keeps "Web-Apps" from breaking at its hyphen.
            nb: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
          })}
        </h1>
        <p className={styles.intro}>{t("intro")}</p>
        <div className={styles.actions}>
          <Button asChild size="lg" className="h-12 px-6 text-base">
            <a href={`mailto:${contactEmail}`}>{t("cta_mail")}</a>
          </Button>
          <a href="#projekte" className={styles.textLink}>
            {t("cta_projects")}
          </a>
        </div>
      </div>
      <div data-coil className={styles.coil} aria-hidden="true" />
    </section>
  );
}
