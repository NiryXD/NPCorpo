import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact — ${SITE.name}`,
  description: `Get in touch with ${SITE.name}.`,
};

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>contact</Eyebrow>
          <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Get in touch.
          </h1>
          <p className="text-muted-foreground mt-6 text-base leading-7">
            Questions, press, or partnerships — send a note and it lands in our
            inbox.
          </p>

          <dl className="border-border mt-10 border-t">
            <div className="border-border grid grid-cols-[6rem_1fr] gap-4 border-b py-4">
              <dt className="text-muted-foreground font-mono text-xs uppercase">
                Email
              </dt>
              <dd className="font-mono text-sm">
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="hover:underline"
                >
                  {SITE.contactEmail}
                </a>
              </dd>
            </div>
            <div className="border-border grid grid-cols-[6rem_1fr] gap-4 border-b py-4">
              <dt className="text-muted-foreground font-mono text-xs uppercase">
                Company
              </dt>
              <dd className="font-mono text-sm">{SITE.name}</dd>
            </div>
          </dl>
        </div>

        <div className="border-border border p-6 sm:p-8">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
