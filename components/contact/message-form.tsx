"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { contact } from "@/data/site";
import { CopyButton } from "./copy-button";

const topics = ["website", "webapp", "automation", "other"] as const;

const field =
  "w-full rounded-2xl border-2 border-field-edge bg-field px-4 py-3 text-ink placeholder:text-ink/65 focus-visible:outline-offset-2";

/**
 * Baut aus den Angaben eine E-Mail und öffnet sie im Mailprogramm. Es geht nichts an
 * den Server, deshalb braucht das Formular weder Postfachzugang noch Spamschutz.
 */
export function MessageForm() {
  const t = useTranslations("contactPage.form");
  const form = useRef<HTMLFormElement>(null);

  function compose() {
    const data = new FormData(form.current!);
    const topic = data.get("topic");
    const name = String(data.get("name")).trim();
    const subject = topic ? `${t("subject")}: ${t(`topics.${topic as (typeof topics)[number]}`)}` : t("subject");
    const phone = String(data.get("phone")).trim();
    const sender = [name, phone && `${t("phoneInMail")}: ${phone}`].filter(Boolean).join("\r\n");
    const body = [String(data.get("message")).trim(), sender].filter(Boolean).join("\r\n\r\n");
    return { subject, body };
  }

  return (
    <form
      ref={form}
      className="flex flex-col gap-7"
      onSubmit={(event) => {
        event.preventDefault();
        const { subject, body } = compose();
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <fieldset>
        <legend className="mb-3 text-xl font-bold">{t("topic")}</legend>
        <div className="flex flex-wrap gap-2.5">
          {topics.map((topic) => (
            <label
              key={topic}
              className="cursor-pointer rounded-full border-2 border-field-edge bg-field px-5 py-2.5 font-semibold hover:border-ink has-checked:border-button has-checked:bg-button has-checked:text-on-button has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input type="radio" name="topic" value={topic} className="sr-only" />
              {t(`topics.${topic}`)}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className="mb-3 block text-xl font-bold">
          {t("message")}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder={t("placeholder")}
          className={`${field} block resize-y`}
        />
      </div>
      <div>
        <label htmlFor="name" className="mb-3 block text-xl font-bold">
          {t("name")}
        </label>
        <input id="name" name="name" autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-xl font-bold">
          {t("phone")}
        </label>
        <p id="phone-hint" className="mb-3 text-base">
          {t("phoneHint")}
        </p>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-describedby="phone-hint"
          className={field}
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <button
          type="submit"
          data-cta=""
          className="cursor-pointer rounded-full bg-button px-[30px] py-4 text-xl font-semibold text-on-button transition-[background-color,transform] duration-200 hover:bg-button-hover active:scale-[.98] motion-reduce:transition-none"
        >
          {t("submit")}
        </button>
        <CopyButton
          getText={() => compose().body}
          label={t("copy")}
          done={t("copied")}
          className="text-link cursor-pointer py-2"
        />
      </div>
      <p className="max-w-[34em] text-base">{t("note")}</p>
    </form>
  );
}
