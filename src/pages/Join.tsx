import { useForm, ValidationError } from "@formspree/react";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { PageHeader, SectionHead } from "@/components/editorial";

const roles = [
  {
    title: "Research Intern",
    desc: "Work on active projects in computer vision, time-series modelling, efficient architectures, or explainable AI. Ideal for undergraduate or graduate students with Python and ML experience.",
  },
  {
    title: "Volunteer Contributor",
    desc: "Contribute to open-source tools, dataset curation, or documentation. No formal ML background required; enthusiasm and willingness to learn are what matter most.",
  },
];

const errorClass = "mt-1.5 text-xs text-destructive";

const Join = () => {
  const [state, handleSubmit] = useForm("xzdoeadv");

  return (
    <Layout>
      <PageHeader
        label="Join"
        title={
          <>
            Join <em className="font-light italic">the lab</em>
          </>
        }
        intro="We welcome researchers, students, and collaborators passionate about efficient, explainable AI for high-stakes problems."
      />

      {/* Roles */}
      <section className="shell mt-16 lg:mt-24">
        <SectionHead index="01" label="Open roles" title="Ways to take part" />
        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12">
          {roles.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 0.06}
              className={`border-t pt-5 lg:col-span-4 ${i === 0 ? "lg:col-start-4" : ""}`}
            >
              <p className="font-mono text-xs text-primary lining-nums">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-2xl font-normal leading-snug">{r.title}</h3>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground">{r.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="shell mt-24 lg:mt-32">
        <SectionHead
          index="02"
          label="Apply"
          title="Apply or get in touch"
          intro="Tell us a little about your background and what you would like to work on."
        />
        <div className="mt-10 grid lg:mt-12 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-6 lg:col-start-4">
            {state.succeeded ? (
              <p className="border-l-2 border-primary pl-4 font-display text-xl leading-snug">
                Thank you for your interest! We'll be in touch.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="join-name" className="field-label">
                      Full name
                    </label>
                    <input id="join-name" type="text" name="name" required autoComplete="name" className="field" />
                    <ValidationError field="name" errors={state.errors} className={errorClass} />
                  </div>
                  <div>
                    <label htmlFor="join-email" className="field-label">
                      Email
                    </label>
                    <input id="join-email" type="email" name="email" required autoComplete="email" className="field" />
                    <ValidationError field="email" errors={state.errors} className={errorClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="join-role" className="field-label">
                    Interested in
                  </label>
                  <select id="join-role" name="role" className="field">
                    <option value="Research Intern">Research Intern</option>
                    <option value="Volunteer Contributor">Volunteer Contributor</option>
                    <option value="Collaboration Inquiry">Collaboration Inquiry</option>
                  </select>
                  <ValidationError field="role" errors={state.errors} className={errorClass} />
                </div>
                <div>
                  <label htmlFor="join-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="join-message"
                    name="message"
                    placeholder="Brief message about your background and interests"
                    rows={5}
                    className="field resize-none"
                  />
                  <ValidationError field="message" errors={state.errors} className={errorClass} />
                </div>
                <button type="submit" disabled={state.submitting} className="btn-ink disabled:opacity-50">
                  {state.submitting ? "Sending..." : "Submit"} <ArrowRight size={16} aria-hidden />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Join;
