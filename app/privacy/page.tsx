import PageHero from "@/components/PageHero";
import { sitePhone, siteEmail } from "@/lib/data";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Privacy Policy"
        text="How TECHALA collects, uses, and protects information submitted through this website."
      />
      <article className="mx-auto max-w-3xl space-y-8 px-4 pb-16 text-sm leading-relaxed text-muted sm:px-5 md:px-6 md:pb-24">
        <section>
          <h2 className="font-display mb-3 text-xl font-semibold text-foreground">Information we collect</h2>
          <p>
            When you book a consultation or send a message, we collect the details you provide — name, email, business type, and any notes about your growth challenge. We use this only to respond to your enquiry and prepare a relevant review.
          </p>
        </section>
        <section>
          <h2 className="font-display mb-3 text-xl font-semibold text-foreground">How we use it</h2>
          <p>
            We do not sell your data. We do not add you to unrelated mailing lists without consent. Enquiries are handled by the TECHALA team in Islamabad.
          </p>
        </section>
        <section>
          <h2 className="font-display mb-3 text-xl font-semibold text-foreground">Contact</h2>
          <p>
            Questions about this policy: {siteEmail} · {sitePhone}
          </p>
        </section>
      </article>
    </>
  );
}
