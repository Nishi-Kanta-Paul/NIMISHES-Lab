import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Globe,
  Facebook,
  GraduationCap,
  Handshake,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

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
  icon: LucideIcon;
  blurb: string;
  columns: string;
  /** Show country filter buttons above this group's cards. */
  filterByCountry?: boolean;
  members: Member[];
};

const groups: Group[] = [
  {
    title: "Lead Researchers",
    icon: Handshake,
    blurb: "Driving individual research tracks and first-authoring lab publications.",
    columns: "sm:grid-cols-2",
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
    icon: UserRound,
    blurb:
      "Researchers at institutions in the United States, Canada, Europe, the United Arab Emirates, and Japan who co-author and mentor our work.",
    columns: "sm:grid-cols-2",
    filterByCountry: true,
    members: [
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
      // {
      //   name: "Md Mostafijur Rahman",
      //   role: "Assistant Professor (Tenure-Track), Dept. of Electrical & Computer Engineering",
      //   affiliation: "Texas Tech University, United States",
      //   country: "United States",
      //   image: "/Profile/MostafijurRahman.png",
      //   links: {
      //     email: "mostafijur.rahman@utexas.edu",
      //     scholar: "https://scholar.google.com/citations?user=e0SzHPMAAAAJ",
      //     linkedin: "https://www.linkedin.com/in/mostafij-rahman",
      //     github: "https://github.com/mostafij-rahman",
      //     website: "https://mostafij-rahman.github.io/",
      //   },
      // },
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

const linkConfig: { key: keyof Links; icon: LucideIcon; label: string; href: (v: string) => string }[] = [
  { key: "email", icon: Mail, label: "Email", href: (v) => `mailto:${v}` },
  { key: "linkedin", icon: Linkedin, label: "LinkedIn", href: (v) => v },
  { key: "scholar", icon: GraduationCap, label: "Google Scholar", href: (v) => v },
  { key: "github", icon: Github, label: "GitHub", href: (v) => v },
  { key: "website", icon: Globe, label: "Website", href: (v) => v },
  { key: "facebook", icon: Facebook, label: "Facebook", href: (v) => v },
];

const ProfileLinks = ({ links, name }: { links?: Links; name: string }) => {
  if (!links) return null;
  const available = linkConfig.filter((c) => links[c.key]);
  if (!available.length) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {available.map((c) => (
        <a
          key={c.key}
          href={c.href(links[c.key] as string)}
          target={c.key === "email" ? undefined : "_blank"}
          rel="noreferrer"
          title={`${name} on ${c.label}`}
          aria-label={`${name} on ${c.label}`}
          className="w-8 h-8 rounded-lg border border-border bg-background/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
        >
          <c.icon size={15} />
        </a>
      ))}
    </div>
  );
};

const Avatar = ({ member, size = "md" }: { member: Member; size?: "md" | "lg" }) => {
  const dim = size === "lg" ? "w-28 h-28 text-2xl" : "w-14 h-14 text-sm";
  return member.image ? (
    <img
      src={member.image}
      alt={member.name}
      className={`${dim} rounded-full object-cover border-2 border-primary/20 shrink-0`}
      loading="lazy"
    />
  ) : (
    <div
      className={`${dim} rounded-full shrink-0 bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 text-primary flex items-center justify-center font-heading font-semibold`}
    >
      {getInitials(member.name)}
    </div>
  );
};

const ALL = "All";

const membersFor = (group: Group, country: string) =>
  group.filterByCountry && country !== ALL ? group.members.filter((m) => m.country === country) : group.members;

/** "All" plus one button per country, most co-authors first. */
const CountryFilter = ({
  group,
  active,
  onChange,
}: {
  group: Group;
  active: string;
  onChange: (country: string) => void;
}) => {
  const counts = new Map<string, number>();
  for (const m of group.members) if (m.country) counts.set(m.country, (counts.get(m.country) ?? 0) + 1);
  const options = [
    { label: ALL, count: group.members.length },
    ...[...counts]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([label, count]) => ({ label, count })),
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label={`Filter ${group.title.toLowerCase()} by country`}>
      {options.map((o) => {
        const on = active === o.label;
        return (
          <button
            key={o.label}
            type="button"
            onClick={() => onChange(o.label)}
            aria-pressed={on}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              on
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
            }`}
          >
            {o.label} <span className={on ? "opacity-80" : "opacity-70"}>({o.count})</span>
          </button>
        );
      })}
    </div>
  );
};

const People = () => {
  const [country, setCountry] = useState(ALL);

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="People"
            subtitle="A small, distributed team of researchers and collaborators building efficient, explainable AI"
          />

          {/* Founder */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto mb-16"
          >
            <div className="relative p-8 rounded-2xl bg-card border border-border overflow-hidden card-interactive">
              <div
                className="absolute inset-0 opacity-60 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 50% 80% at 8% 0%, hsl(199 89% 48% / 0.10), transparent 70%)",
                }}
              />
              <div className="relative flex flex-col sm:flex-row gap-7 items-start">
                <Avatar member={founder} size="lg" />
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-2xl">{founder.name}</h3>
                  <p className="text-primary text-sm font-medium mt-1">{founder.role}</p>
                  <p className="text-sm text-muted-foreground">{founder.affiliation}</p>
                  {founder.location && <p className="text-sm text-muted-foreground mt-0.5">{founder.location}</p>}
                  <ProfileLinks links={founder.links} name={founder.name} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Groups */}
          <div className="max-w-5xl mx-auto space-y-14">
            {groups.map((group) => (
              <div key={group.title}>
                <div className="flex items-center gap-2 mb-1">
                  <group.icon className="h-5 w-5 text-primary" />
                  <h3 className="font-heading font-semibold text-xl">{group.title}</h3>
                  <span className="text-xs text-muted-foreground">({group.members.length})</span>
                </div>
                <p className={`text-sm text-muted-foreground ${group.filterByCountry ? "mb-4" : "mb-6"}`}>{group.blurb}</p>
                {group.filterByCountry && <CountryFilter group={group} active={country} onChange={setCountry} />}

                <div className={`grid grid-cols-1 ${group.columns} gap-5`}>
                  {membersFor(group, country).map((member, i) => (
                    <motion.div
                      key={member.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="p-5 rounded-xl bg-card border border-border card-interactive h-full"
                    >
                      <div className="flex items-start gap-4 h-full">
                        <Avatar member={member} />
                        <div className="min-w-0 flex-1 flex flex-col self-stretch">
                          <p className="font-heading font-semibold leading-snug">{member.name}</p>
                          {member.role && <p className="text-sm text-primary mt-0.5">{member.role}</p>}
                          {member.affiliation && (
                            <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{member.affiliation}</p>
                          )}
                          {member.location && (
                            <p className="text-sm text-muted-foreground mt-0.5">{member.location}</p>
                          )}
                          {member.bio && (
                            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{member.bio}</p>
                          )}
                          <div className="mt-auto">
                            <ProfileLinks links={member.links} name={member.name} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="max-w-5xl mx-auto text-sm text-muted-foreground mt-14 text-center">
            Interested in joining or collaborating? See{" "}
            <Link to="/join" className="text-primary hover:underline">
              Join Us
            </Link>
            .
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default People;
