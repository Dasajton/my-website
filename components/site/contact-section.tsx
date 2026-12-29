import { getTranslations } from "next-intl/server";
import { contact } from "@/data/site";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { ButtonLink } from "./button-link";

type ContactSectionProps = {
  locale: Locale;
  title: string;
  id?: string;
  /** Hintergrund des Abschnitts darüber, damit der Verlauf nahtlos beginnt. */
  from?: "white" | "mist";
};

export async function ContactSection({
  locale,
  title,
  id,
  from = "white",
}: ContactSectionProps) {
  const t = await getTranslations({ locale, namespace: "contact" });
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(t("subject"))}`;

  return (
    <section
      id={id}
      className={cn(
        "bg-linear-to-b to-sky",
        from === "white" ? "from-page" : "from-mist"
      )}
    >
      <div className="reveal wrap flex flex-col items-center gap-[22px] pt-[88px] pb-[104px] text-center">
        <h2 className="heading-1 text-[clamp(42px,6.4vw,82px)]">{title}</h2>
        <p className="text-[22px]">{t("text")}</p>
        <ButtonLink href={localePath(locale, "/kontakt")}>{t("cta")}</ButtonLink>
        <p className="text-base">
          {t.rich("address", {
            mail: () => (
              <a href={mailto} className="underline underline-offset-4 hover:text-link-hover">
                {contact.email}
              </a>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
