import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowLink, Container, PublicPageIntro } from "@/components/public/layout";
import { LEADERS } from "@/components/public/leadership";
import { publicPageMetadata } from "@/components/public/metadata";
import { JsonLd, faqSchema, founderProfileSchema } from "@/components/public/structured-data";
import type { AppLocale } from "@/i18n/routing";

export function generateMetadata() {
  return publicPageMetadata("founder", "/founder");
}

export default async function FounderPage() {
  const [t, tc, locale] = await Promise.all([
    getTranslations("public.founder"),
    getTranslations("common.footer.links"),
    getLocale(),
  ]);
  const founder = LEADERS.find((l) => l.id === "founder");
  if (!founder) throw new Error("LEADERS must contain the founder");
  const faq = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
  ];
  return (
    <>
      <JsonLd data={founderProfileSchema(locale as AppLocale)} />
      <JsonLd data={faqSchema(faq)} />
      <PublicPageIntro title={t("title")} lead={t("lead")} />
      <Container className="grid gap-12 pb-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Image
            src={founder.photo}
            alt={founder.name}
            width={founder.photoWidth}
            height={founder.photoHeight}
            unoptimized
            priority
            className="aspect-[4/5] w-full max-w-sm rounded-lg border border-border bg-mist object-cover object-top lg:col-span-4"
          />
          <div className="grid content-start gap-10 lg:col-span-8">
            <section aria-labelledby="who" className="grid gap-3">
              <h2 id="who" className="font-display text-2xl font-medium text-ink">
                {t("whoTitle")}
              </h2>
              <p className="measure text-lg leading-relaxed text-ink">{t("whoBody")}</p>
            </section>
            <section aria-labelledby="why" className="grid gap-3">
              <h2 id="why" className="font-display text-2xl font-medium text-ink">
                {t("beliefTitle")}
              </h2>
              <p className="measure text-lg leading-relaxed text-ink">{t("beliefBody")}</p>
            </section>
            <section aria-labelledby="team" className="grid gap-3">
              <h2 id="team" className="font-display text-2xl font-medium text-ink">
                {t("teamTitle")}
              </h2>
              <p className="measure text-lg leading-relaxed text-ink">{t("teamBody")}</p>
            </section>
            <ArrowLink href="/our-story">{t("readLetter")}</ArrowLink>
          </div>
        </div>
        <section aria-labelledby="faq" className="grid gap-5 border-t border-border pt-10">
          <h2 id="faq" className="font-display text-2xl font-medium text-ink">
            {t("faqTitle")}
          </h2>
          <dl className="grid gap-6">
            {faq.map((e) => (
              <div key={e.q} className="grid gap-1">
                <dt className="font-semibold text-ink">{e.q}</dt>
                <dd className="measure text-base leading-relaxed text-muted">{e.a}</dd>
              </div>
            ))}
          </dl>
        </section>
        <ArrowLink href="/about">{tc("about")}</ArrowLink>
      </Container>
    </>
  );
}
