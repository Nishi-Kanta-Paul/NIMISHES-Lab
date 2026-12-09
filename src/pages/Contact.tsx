import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { PageHeader, SectionIndex, TextLink } from "@/components/editorial";

const LAB_EMAIL = "nimisheslab72@gmail.com";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <PageHeader
        label="Contact"
        title={
          <>
            Get in <em className="font-light italic">touch</em>
          </>
        }
        intro="Get in touch with NIMISHES Lab about our research, a collaboration, or joining the lab."
      />

      <section className="shell mt-16 lg:mt-24">
        <div className="grid gap-x-8 gap-y-14 border-t border-foreground pt-6 lg:grid-cols-12">
          {/* Details */}
          <Reveal className="lg:col-span-4">
            <div className="space-y-8">
              <div>
                <SectionIndex as="h2" index="01" label="Email" />
                <div className="mt-3">
                  <a
                    href={`mailto:${LAB_EMAIL}`}
                    className="break-words font-display text-2xl underline decoration-border decoration-1 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary"
                  >
                    {LAB_EMAIL}
                  </a>
                </div>
              </div>
              <div>
                <SectionIndex as="h2" index="02" label="Location" />
                <div className="mt-3 font-display text-2xl">Bangladesh</div>
                <div className="mt-1 text-sm text-muted-foreground">Remote research lab</div>
              </div>
              <div>
                <SectionIndex as="h2" index="03" label="Joining" />
                <div className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  For internships and volunteer roles, use the application form.
                </div>
                <div className="mt-3">
                  <TextLink to="/join">Join the lab</TextLink>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <SectionIndex as="h2" index="04" label="Message" />
            {submitted ? (
              <p className="mt-6 border-l-2 border-primary pl-4 font-display text-xl leading-snug">
                Thank you! We'll respond shortly.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Name
                    </label>
                    <input id="contact-name" type="text" required autoComplete="name" className="field" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input id="contact-email" type="email" required autoComplete="email" className="field" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="field-label">
                    Subject
                  </label>
                  <input id="contact-subject" type="text" className="field" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea id="contact-message" rows={6} required className="field resize-none" />
                </div>
                <button type="submit" className="btn-ink">
                  Send message <ArrowRight size={16} aria-hidden />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
