import { useState } from "react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { FilterTabs, PageHeader, SectionHead, SectionIndex, TextLink } from "@/components/editorial";

type Links = {
  email?: string;
  linkedin?: string;
  scholar?: string;
  github?: string;
  website?: string;
  facebook?: string;
};

type Member = {
  name: string;
  role?: string;
  affiliation?: string;
  location?: string;
  /** Country of the member's institution, used by the country filter. */
  country?: string;
  image?: string;
  /** Short intro, used sparingly - most cards keep to name/role/affiliation. */
  bio?: string;
  links?: Links;
};

const founder: Member = {
  name: "Nishi Kanta Paul",
  role: "Founder & Research Lead",
  affiliation: "NIMISHES Lab",
  image: "/Profile/Nishi.jpeg",
  links: {
    email: "nishikantapaul108@gmail.com",
    scholar: "https://scholar.google.com/citations?user=tn-UPUAAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/nishi-kanta-paul-4251351b8/",
    github: "https://github.com/Nishi-Kanta-Paul",
    website: "https://nishi-kanta-paul.github.io/",
  },
};

type Group = {
  title: string;
  blurb: string;
  /** Show country filter buttons above this group's cards. */
  filterByCountry?: boolean;
  members: Member[];
};

const groups: Group[] = [
  {
    title: "Lead Researchers",
    blurb: "Driving individual research tracks and first-authoring lab publications.",
    members: [
      {
        name: "Md Shihabul Islam Shovo",
        role: "Lead Researcher",
        affiliation: "NIMISHES Lab",
        image: "/Profile/Shovo.png",
        links: {
          email: "shihabul900@gmail.com",
          scholar: "https://scholar.google.com/citations?user=qg1UAcYAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/shihabul-islam-shovo/",
          github: "https://github.com/Shihabul-Shuvo/",
          website: "https://shihabul-shuvo.github.io/",
        },
      },
      {
        name: "Farhana Hossain Swarnali",
        role: "Lead Researcher",
        affiliation: "PhD Student, University of Utah",
        image: "/Profile/Swarnali.jpg",
        links: {
          scholar: "https://scholar.google.com/citations?user=IoIfBloAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/farhanaswarnali/",
        },
      },
    ],
  },
  {
    title: "Co-authors & Mentors",
    blurb:
      "Researchers at institutions in the United States, Canada, Europe, the United Arab Emirates, and Japan who co-author and mentor our work.",
    filterByCountry: true,
    members: [
      {
        name: "Claudio Marrocco",
        role: "Associate Professor, AIDA Lab",
        affiliation: "University of Cassino and Southern Lazio, Italy",
        country: "Italy",
        image: "/Profile/ClaudioMarrocco.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=ed4B7I4AAAAJ&hl=en",
          website: "https://www.unicas.it/aidalab/people/",
        },
      },
      {
        name: "Désiré Sidibé",
        role: "Professor, IBISC Laboratory",
        affiliation: "Université d'Évry – Paris-Saclay, France",
        country: "France",
        image: "/Profile/DesireSidibe.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=RuWlFUsAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/d%C3%A9sir%C3%A9-sidibe-0860024/",
          website: "https://sites.google.com/view/dsidibe/",
        },
      },
      {
        name: "Henning Müller",
        role: "Professor, Computer Science & Radiology",
        affiliation: "HES-SO Valais-Wallis & University of Geneva, Switzerland",
        country: "Switzerland",
        image: "/Profile/HenningMuller.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=UEZ9RlUAAAAJ&hl=en",
          website: "https://www.hevs.ch/en/collaborateurs/muller-1609",
        },
      },
      {
        name: "Dwarikanath Mahapatra",
        role: "Assistant Professor, Dept. of Computer Science",
        affiliation: "Khalifa University, Abu Dhabi, United Arab Emirates",
        country: "United Arab Emirates",
        image: "/Profile/DwarikanathMahapatra.png",
        links: {
          email: "dwarikanath.mahapatra@ku.ac.ae",
          scholar: "https://scholar.google.com/citations?user=j5K7HPoAAAAJ&hl=en",
          website: "https://www.ku.ac.ae/college-people/dwarikanath-mahapatra/",
        },
      },
      // {
        // name: "Camila Gonz\u00e1lez",
        // role: "Assistant Professor (Tenure-Track) & PI, RIIC Lab",
        // affiliation:
          // "Dept. of Anesthesia, Intensive Care Medicine, and Pain Medicine, Medical University of Vienna, Austria",
        // image: "/Profile/ProfCamila.png",
        // links: {
          // scholar: "https://scholar.google.com/citations?user=VbpLc7YAAAAJ&hl=en",
          // website: "https://riic.ai/",
        // },
      // },
      // {
      //   name: "Kishor Morol",
      //   role: "AI Safety Researcher, Meta",
      //   affiliation: "Founder, ELITE Research Lab",
      //   location: "New York, United States",
      //   image: "/Profile/KishorMorol.png",
      //   links: {
      //     scholar: "https://scholar.google.com/citations?user=pjn3jg4AAAAJ&hl=en",
      //     linkedin: "https://www.linkedin.com/in/kishormorol/",
      //     website: "https://elitelab.ai/",
      //   },
      // },
      {
        name: "Asma Jodeiri Akbarfam",
        role: "Assistant Professor",
        affiliation: "Washington State University",
        country: "United States",
        image: "/Profile/ProfAsma.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=i87DIwIAAAAJ&hl=en",
          website: "https://dblp.org/pid/344/1938.html",
        },
      },
      {
        name: "Shereen Ismail",
        role: "Research Scientist",
        affiliation: "Merit Network, University of Michigan",
        country: "United States",
        image: "/Profile/DrShereen.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=zlzGrwIAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/shereen-ismail-phd-49b35415/",
        },
      },
      {
        name: "Jamil Fayyad",
        role: "Assistant Professor, Dept. of Electrical Engineering",
        affiliation: "American University of Sharjah, United Arab Emirates",
        country: "United Arab Emirates",
        image: "/Profile/JamilFayyad.png",
        links: {
          scholar: "https://scholar.google.ca/citations?user=zCvXxewAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/jamilfayyad/",
          github: "https://github.com/jfayyad",
          website: "https://jfayyad.com",
        },
      },
      {
        name: "Md Mostafijur Rahman",
        role: "Assistant Professor (Tenure-Track), Dept. of Electrical & Computer Engineering",
        affiliation: "Texas Tech University, United States",
        country: "United States",
        image: "/Profile/MostafijurRahman.png",
        links: {
          email: "mostafijur.rahman@utexas.edu",
          scholar: "https://scholar.google.com/citations?user=e0SzHPMAAAAJ",
          linkedin: "https://www.linkedin.com/in/mostafij-rahman",
          github: "https://github.com/mostafij-rahman",
          website: "https://mostafij-rahman.github.io/",
        },
      },
      {
        name: "Xiaomin Lin",
        role: "Assistant Professor",
        affiliation: "University of South Florida",
        country: "United States",
        image: "/Profile/XiaominLin.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=nudP80UAAAAJ&hl=en",
        },
      },
      {
        name: "Trung Tien Dong",
        role: "PhD Student, Electrical & Computer Engineering",
        affiliation: "University of South Florida",
        country: "United States",
        image: "/Profile/TrungTienDong.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=G8nWNPsAAAAJ&hl=en",
        },
      },
      {
        name: "Essam A. Rashed",
        role: "Professor, Graduate School of Information Science",
        affiliation: "University of Hyogo, Japan",
        country: "Japan",
        image: "/Profile/EssamRashed.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=ihTTcfkAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/rashed",
          website: "https://rashedlab.github.io/",
        },
      },
      {
        name: "Guanghui Wang",
        role: "Professor, Dept. of Computer Science",
        affiliation: "Toronto Metropolitan University, Canada",
        country: "Canada",
        image: "/Profile/GuanghuiWang.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=I_5aoAwAAAAJ&hl=en",
          website: "https://www.cs.torontomu.ca/~wangcs/",
        },
      },
      {
        name: "Ciro Russo",
        role: "Postdoctoral Researcher, AIDA Lab",
        affiliation: "University of Cassino and Southern Lazio, Italy",
        country: "Italy",
        image: "/Profile/CiroRusso.png",
        links: {
          scholar: "https://scholar.google.com/citations?user=8Cs4LRYAAAAJ&hl=en",
          linkedin: "https://www.linkedin.com/in/ciro-russo-b14056100/",
          github: "https://github.com/cirorusso2910",
        },
      },
    ],
  },
];

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

const linkConfig: { key: keyof Links; label: string; full: string; href: (v: string) => string }[] = [
  { key: "email", label: "Email", full: "Email", href: (v) => `mailto:${v}` },
  { key: "scholar", label: "Scholar", full: "Google Scholar", href: (v) => v },
  { key: "linkedin", label: "LinkedIn", full: "LinkedIn", href: (v) => v },
  { key: "github", label: "GitHub", full: "GitHub", href: (v) => v },
  { key: "website", label: "Website", full: "Website", href: (v) => v },
  { key: "facebook", label: "Facebook", full: "Facebook", href: (v) => v },
];

const ProfileLinks = ({ links, name, className }: { links?: Links; name: string; className?: string }) => {
  if (!links) return null;
  const available = linkConfig.filter((c) => links[c.key]);
  if (!available.length) return null;

  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 ${className ?? ""}`}>
      {available.map((c) => (
        <li key={c.key}>
          <a
            href={c.href(links[c.key] as string)}
            target={c.key === "email" ? undefined : "_blank"}
            rel="noreferrer"
            title={`${name} on ${c.full}`}
            aria-label={`${name} on ${c.full}`}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary hover:underline hover:underline-offset-4"
          >
            {c.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

const Avatar = ({ member, className }: { member: Member; className: string }) =>
  member.image ? (
    <img
      src={member.image}
      alt={member.name}
      className={`${className} shrink-0 rounded-md bg-muted object-cover`}
      loading="lazy"
    />
  ) : (
    <div
      className={`${className} flex shrink-0 items-center justify-center rounded-md bg-secondary font-display text-lg text-muted-foreground`}
    >
      {getInitials(member.name)}
    </div>
  );

const ALL = "All";

const membersFor = (group: Group, country: string) =>
  group.filterByCountry && country !== ALL ? group.members.filter((m) => m.country === country) : group.members;

/** "All" plus one option per country, most co-authors first. */
const countryOptions = (group: Group) => {
  const counts = new Map<string, number>();
  for (const m of group.members) if (m.country) counts.set(m.country, (counts.get(m.country) ?? 0) + 1);
  return [
    { value: ALL, count: group.members.length },
    ...[...counts]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([value, count]) => ({ value, count })),
  ];
};

const People = () => {
  const [country, setCountry] = useState(ALL);

  return (
    <Layout>
      <PageHeader
        label="People"
        title="People"
        intro="A small, distributed team of researchers and collaborators building efficient, explainable AI."
      />

      {/* Founder */}
      <section className="shell mt-16 lg:mt-24">
        <Reveal className="grid gap-x-8 gap-y-8 border-t border-foreground pt-6 lg:grid-cols-12">
          <SectionIndex as="h2" index="01" label="Founder" className="lg:col-span-3 lg:pt-2" />
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end lg:col-span-9">
            <Avatar member={founder} className="aspect-[4/5] w-44 sm:w-52" />
            <div className="pb-1">
              <p className="eyebrow text-primary">{founder.role}</p>
              <p className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] sm:text-5xl">
                {founder.name}
              </p>
              <p className="mt-2 text-[15px] text-muted-foreground">{founder.affiliation}</p>
              {founder.location && <p className="mt-0.5 text-[15px] text-muted-foreground">{founder.location}</p>}
              <ProfileLinks links={founder.links} name={founder.name} className="mt-5" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Groups */}
      {groups.map((group, gi) => {
        const members = membersFor(group, country);
        return (
          <section key={group.title} className="shell mt-24 lg:mt-32">
            <SectionHead
              index={String(gi + 2).padStart(2, "0")}
              label={`${group.members.length} people`}
              title={group.title}
              intro={group.blurb}
            />
            {group.filterByCountry && (
              <FilterTabs
                label={`Filter ${group.title.toLowerCase()} by country`}
                options={countryOptions(group)}
                active={country}
                onChange={setCountry}
                className="mt-10"
              />
            )}
            <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
              {members.map((member, i) => (
                <Reveal as="li" key={member.name} delay={(i % 3) * 0.05} className="border-t pt-5">
                  <div className="flex gap-4">
                    <Avatar member={member} className="h-16 w-16" />
                    <div className="min-w-0">
                      <p className="font-display text-xl leading-snug">{member.name}</p>
                      {member.role && <p className="mt-1 text-sm leading-snug text-foreground/80">{member.role}</p>}
                    </div>
                  </div>
                  {member.affiliation && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.affiliation}</p>
                  )}
                  {member.location && <p className="mt-0.5 text-sm text-muted-foreground">{member.location}</p>}
                  {member.bio && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>}
                  <ProfileLinks links={member.links} name={member.name} className="mt-3" />
                </Reveal>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="shell mt-20">
        <div className="grid border-t pt-6 lg:grid-cols-12 lg:gap-x-8">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground lg:col-span-9 lg:col-start-4">
            Interested in joining or collaborating?
            <TextLink to="/join">Join us</TextLink>
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default People;
