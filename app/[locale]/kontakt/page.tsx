import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { CopyText } from "@/components/contact/copy-button";
import { MessageForm } from "@/components/contact/message-form";
import { PaperPlane } from "@/components/contact/paper-plane";
import { Hills, Sun } from "@/components/scene/landscape";
import { Shell } from "@/components/site/shell";
import { contact } from "@/data/site";
import { externalProps } from "@/lib/external-link";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/kontakt";
const steps = ["read", "ask", "answer"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return pageMetadata({ locale, path, title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ContactPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const { contactPage } = await getMessages({ locale });

  return (
    <Shell locale={locale} path={path} active="contact" footerClassName="bg-page">
      <section className="relative pb-[clamp(130px,17vw,230px)]">
        <Sun time="day" className="top-1 right-[8%] w-[clamp(130px,19vw,250px)]" />
        <Hills time="day" className="h-[clamp(110px,16vw,210px)]" />
        <div className="wrap relative">
          <PaperPlane className="absolute top-8 right-[3%] w-[44%] max-w-[540px] max-md:hidden" />
          <div className="intro relative flex flex-col items-start gap-4 pt-10 md:pt-14">
            <h1 className="heading-1 text-[clamp(56px,9.4vw,122px)]">{t("title")}</h1>
            <p className="max-w-[22em] text-[22px] leading-[1.45]">{t("text")}</p>
          </div>
        </div>
      </section>

      <div className="bg-page">
        <div className="wrap grid items-start gap-x-20 gap-y-16 pt-6 pb-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section aria-labelledby="nachricht" className="rounded-card bg-mist p-[clamp(22px,4vw,48px)]">
            <h2 id="nachricht" className="sr-only">
              {t("form.title")}
            </h2>
            <NextIntlClientProvider locale={locale} messages={{ contactPage }}>
              <MessageForm />
            </NextIntlClientProvider>
          </section>

          <div className="flex flex-col gap-14 lg:pt-6">
            <section aria-labelledby="direkt">
              <h2 id="direkt" className="heading-3 mb-4 text-[30px]">
                {t("direct.title")}
              </h2>
              <p className="break-words">
                <a href={`mailto:${contact.email}`} className="text-link py-1 text-xl">
                  {contact.email}
                </a>
              </p>
              <CopyText
                text={contact.email}
                label={t("direct.copy")}
                done={t("form.copied")}
                className="mt-3 cursor-pointer rounded-full bg-sky-soft px-5 py-2.5 text-base font-semibold hover:bg-sky"
              />
              <p className="mt-7">
                {t.rich("direct.linkedin", {
                  link: (chunks) => (
                    <a href={contact.linkedin} {...externalProps(contact.linkedin)} className="text-link">
                      {chunks}
                    </a>
                  ),
                })}
              </p>
            </section>

            <section aria-labelledby="danach">
              <h2 id="danach" className="heading-3 mb-5 text-[30px]">
                {t("next.title")}
              </h2>
              <ol className="flex flex-col gap-6">
                {steps.map((key) => (
                  <li key={key}>
                    <h3 className="text-xl font-bold">{t(`next.${key}.title`)}</h3>
                    <p>{t(`next.${key}.text`)}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}
