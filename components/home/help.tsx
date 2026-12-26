import { useTranslations } from "next-intl";
import { contactEmail } from "@/data/social";
import styles from "./home.module.css";

const topics = ["apps", "automation", "hosting"] as const;

export function Help() {
  const t = useTranslations("help");

  return (
    <section className={styles.help}>
      <h2 className={styles.sectionTitle}>{t("title")}</h2>
      <dl>
        {topics.map((topic) => (
          <div key={topic}>
            <dt>{t(`${topic}_title`)}</dt>
            <dd>{t(`${topic}_text`)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function HomeContact() {
  const t = useTranslations("home_contact");

  return (
    <section className={styles.contact}>
      <h2 className={styles.sectionTitle}>{t("title")}</h2>
      <div>
        <p>{t("text")}</p>
        <a href={`mailto:${contactEmail}`} className={styles.mail}>
          {contactEmail}
        </a>
      </div>
    </section>
  );
}
