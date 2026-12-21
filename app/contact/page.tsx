import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { SocialIcon } from "@/components/icons";
import { contact, socials } from "@/lib/site-config";
import { siteImage } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "We'd love to hear from you.",
};

export default function Contact() {
  // Form tabhi dikhta hai jab Shopify store connected ho (message Shopify ke through aata hai)
  const formEnabled = !!process.env.SHOPIFY_STORE_DOMAIN;
  const hasDetails = !!contact.email || !!contact.whatsapp || socials.length > 0;

  return (
    <>
      <PageHero
        eyebrow="AUMM · The Calcutta Label"
        title="Contact Us"
        subtitle="We'd love to hear from you."
        src={siteImage("hero-contact")}
        alt="AUMM"
        size="sm"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <div className={`grid gap-14 lg:gap-24 ${formEnabled && hasDetails ? "lg:grid-cols-[1fr_1.4fr]" : "mx-auto max-w-2xl"}`}>
          {hasDetails && (
            <Reveal>
              <p className="eyebrow">Reach us</p>
              <h2 className="display mt-3 text-3xl md:text-4xl">Write to us</h2>
              <div className="my-7 h-px w-16 bg-gold" />
              <dl className="space-y-8">
                {contact.email && (
                  <div>
                    <dt className="field-label">Email</dt>
                    <dd className="mt-2">
                      <a href={`mailto:${contact.email}`} className="break-words font-serif text-2xl text-emerald-deep transition-colors duration-500 hover:text-gold-dark">
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                )}
                {contact.whatsapp && (
                  <div>
                    <dt className="field-label">WhatsApp</dt>
                    <dd className="mt-2">
                      <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-serif text-2xl text-emerald-deep transition-colors duration-500 hover:text-gold-dark">
                        +{contact.whatsapp}
                      </a>
                    </dd>
                  </div>
                )}
                {socials.length > 0 && (
                  <div>
                    <dt className="field-label">Follow us</dt>
                    <dd className="mt-3 flex gap-5 text-emerald-deep">
                      {socials.map((s) => (
                        <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="transition-colors duration-500 hover:text-gold-dark">
                          <SocialIcon name={s.key} className="h-6 w-6" />
                        </a>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </Reveal>
          )}

          {formEnabled && (
            <Reveal delay={120} className="border border-gold-light/70 bg-pearl/50 p-7 md:p-12">
              <p className="eyebrow">Send a message</p>
              <h2 className="display mt-3 text-3xl md:text-4xl">How can we help?</h2>
              <div className="my-7 h-px w-16 bg-gold" />
              <ContactForm />
            </Reveal>
          )}

          {!formEnabled && !hasDetails && (
            <p className="text-center text-sm font-light text-ink/60">
              Contact details will be added soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
