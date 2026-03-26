import {
  contactLinks,
  educationList,
  experienceList,
  featuredProjects,
  skillGroups,
  spotlightItems,
} from "./portfolio-data";

export default function Home() {
  const navigation = [
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  const experienceThemes = [
    {
      glow: "from-cyan-400/22 via-cyan-400/6 to-transparent",
      marker: "bg-cyan-300",
      meta: "border-cyan-400/18 bg-cyan-400/10 text-cyan-50",
      stack: "border-cyan-400/18 bg-cyan-400/10 text-cyan-100",
    },
    {
      glow: "from-violet-400/22 via-violet-400/6 to-transparent",
      marker: "bg-violet-300",
      meta: "border-violet-400/18 bg-violet-400/10 text-violet-50",
      stack: "border-violet-400/18 bg-violet-400/10 text-violet-100",
    },
    {
      glow: "from-emerald-400/22 via-emerald-400/6 to-transparent",
      marker: "bg-emerald-300",
      meta: "border-emerald-400/18 bg-emerald-400/10 text-emerald-50",
      stack: "border-emerald-400/18 bg-emerald-400/10 text-emerald-100",
    },
    {
      glow: "from-amber-300/22 via-amber-300/6 to-transparent",
      marker: "bg-amber-300",
      meta: "border-amber-300/18 bg-amber-300/10 text-amber-50",
      stack: "border-amber-300/18 bg-amber-300/10 text-amber-100",
    },
    {
      glow: "from-fuchsia-400/22 via-fuchsia-400/6 to-transparent",
      marker: "bg-fuchsia-300",
      meta: "border-fuchsia-400/18 bg-fuchsia-400/10 text-fuchsia-50",
      stack: "border-fuchsia-400/18 bg-fuchsia-400/10 text-fuchsia-100",
    },
    {
      glow: "from-sky-400/22 via-sky-400/6 to-transparent",
      marker: "bg-sky-300",
      meta: "border-sky-400/18 bg-sky-400/10 text-sky-50",
      stack: "border-sky-400/18 bg-sky-400/10 text-sky-100",
    },
  ];

  const projectThemes = [
    {
      glow: "from-cyan-400/16 via-cyan-400/6 to-transparent",
      badge: "bg-cyan-300 text-slate-950",
      chip: "border-cyan-400/18 bg-cyan-400/10 text-cyan-100",
      marker: "bg-cyan-300",
    },
    {
      glow: "from-violet-400/16 via-violet-400/6 to-transparent",
      badge: "bg-violet-300 text-slate-950",
      chip: "border-violet-400/18 bg-violet-400/10 text-violet-100",
      marker: "bg-violet-300",
    },
    {
      glow: "from-emerald-400/16 via-emerald-400/6 to-transparent",
      badge: "bg-emerald-300 text-slate-950",
      chip: "border-emerald-400/18 bg-emerald-400/10 text-emerald-100",
      marker: "bg-emerald-300",
    },
    {
      glow: "from-amber-300/16 via-amber-300/6 to-transparent",
      badge: "bg-amber-300 text-slate-950",
      chip: "border-amber-300/18 bg-amber-300/10 text-amber-100",
      marker: "bg-amber-300",
    },
    {
      glow: "from-fuchsia-400/16 via-fuchsia-400/6 to-transparent",
      badge: "bg-fuchsia-300 text-slate-950",
      chip: "border-fuchsia-400/18 bg-fuchsia-400/10 text-fuchsia-100",
      marker: "bg-fuchsia-300",
    },
  ];

  const skillThemes = [
    {
      glow: "from-cyan-400/18 via-cyan-400/6 to-transparent",
      marker: "bg-cyan-300",
      badge: "border-cyan-300/20 bg-cyan-300/10 text-cyan-50",
      chip: "border-cyan-400/16 bg-cyan-400/8 text-cyan-50",
    },
    {
      glow: "from-violet-400/18 via-violet-400/6 to-transparent",
      marker: "bg-violet-300",
      badge: "border-violet-300/20 bg-violet-300/10 text-violet-50",
      chip: "border-violet-400/16 bg-violet-400/8 text-violet-50",
    },
    {
      glow: "from-emerald-400/18 via-emerald-400/6 to-transparent",
      marker: "bg-emerald-300",
      badge: "border-emerald-300/20 bg-emerald-300/10 text-emerald-50",
      chip: "border-emerald-400/16 bg-emerald-400/8 text-emerald-50",
    },
    {
      glow: "from-amber-300/18 via-amber-300/6 to-transparent",
      marker: "bg-amber-300",
      badge: "border-amber-300/20 bg-amber-300/10 text-amber-50",
      chip: "border-amber-300/16 bg-amber-300/8 text-amber-50",
    },
    {
      glow: "from-fuchsia-400/18 via-fuchsia-400/6 to-transparent",
      marker: "bg-fuchsia-300",
      badge: "border-fuchsia-300/20 bg-fuchsia-300/10 text-fuchsia-50",
      chip: "border-fuchsia-400/16 bg-fuchsia-400/8 text-fuchsia-50",
    },
    {
      glow: "from-sky-400/18 via-sky-400/6 to-transparent",
      marker: "bg-sky-300",
      badge: "border-sky-300/20 bg-sky-300/10 text-sky-50",
      chip: "border-sky-400/16 bg-sky-400/8 text-sky-50",
    },
    {
      glow: "from-rose-400/18 via-rose-400/6 to-transparent",
      marker: "bg-rose-300",
      badge: "border-rose-300/20 bg-rose-300/10 text-rose-50",
      chip: "border-rose-400/16 bg-rose-400/8 text-rose-50",
    },
  ];

  return (
    <div className="relative flex-1 overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[34rem] bg-gradient-to-b from-cyan-400/8 via-sky-400/4 to-transparent" />

      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/72 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-10 lg:px-12">
          <a
            href="#top"
            className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-slate-100 uppercase"
          >
            <span className="soft-ring flex size-11 items-center justify-center rounded-2xl bg-slate-900 text-slate-100">
              TP
            </span>
            <span className="hidden sm:inline">Tejas Ajay Parse</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="/resume/Tejas_Ajay_Parse_Resume.pdf"
            download
            className="rounded-full bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-200"
          >
            Download Resume
          </a>
        </div>
      </header>

      <main
        id="top"
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pb-24 pt-8 sm:px-10 lg:px-12"
      >
        <section className="grid gap-8 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-14">
          <div className="space-y-8">
            <div className="space-y-5">
              <span className="section-kicker">Full-Stack Engineer • Product Systems • AI Workflows</span>
              <h1 className="balance max-w-5xl text-5xl font-semibold tracking-tight text-slate-50 sm:text-6xl lg:text-7xl">
                Building <span className="gradient-text">high-signal software</span> for
                teams that value quality and depth.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
                I’m Tejas Ajay Parse, a full-stack engineer working across React, Next.js,
                Node.js, FastAPI, Kafka, search systems, and AI-assisted workflows. I
                like building products that feel intentional on the surface and stay
                dependable underneath. Outside work, I enjoy competing in coding contests
                on LeetCode.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="/resume/Tejas_Ajay_Parse_Resume.pdf"
                download
                className="rounded-full bg-cyan-300 px-6 py-3.5 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-200"
              >
                Download Resume
              </a>
              <a
                href="#experience"
                className="rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-center text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-900"
              >
                Explore Experience
              </a>
            </div>
          </div>

          <div className="surface-card-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(167,139,250,0.16),transparent_36%)]" />

            <div className="relative space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] text-slate-400 uppercase">
                  Current Focus
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50">
                  Frontend systems, backend performance, testing, search, and AI workflows.
                </h2>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  Recent work spans product tooling, Kafka ETL pipelines, Elasticsearch
                  freshness, FastAPI services, and automation that helps teams ship with
                  more confidence.
                </p>
              </div>

              <div className="grid gap-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http") ? "noopener noreferrer" : undefined
                    }
                    className="flex items-center justify-between rounded-[1.35rem] border border-slate-800 bg-slate-950/80 px-4 py-4 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-slate-600 hover:bg-slate-950"
                  >
                    <span className="text-slate-400">{link.label}</span>
                    <span>{link.value}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 py-4">
          <SectionHeader
            eyebrow="Experience"
            title="Experience."
            copy=""
          />

          <div className="mt-8 grid gap-5">
            {experienceList.map((experience, index) => {
              const theme = experienceThemes[index % experienceThemes.length];
              const isCurrent = experience.dates.includes("Present");

              return (
              <details
                key={`${experience.company}-${experience.role}`}
                className="experience-details surface-card-strong relative overflow-hidden rounded-[2.1rem]"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-r ${theme.glow}`}
                />

                <summary className="experience-summary relative cursor-pointer list-none p-6 sm:p-8">
                  <div className="grid gap-6 xl:grid-cols-[1fr_auto] xl:items-center">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`size-2.5 rounded-full ${theme.marker}`} />
                        <p className="text-xs font-semibold tracking-[0.24em] text-slate-400 uppercase">
                          Role {index + 1}
                        </p>
                        {isCurrent ? (
                          <span
                            className={`rounded-full border px-3 py-1 text-[0.7rem] font-semibold tracking-[0.16em] uppercase ${theme.meta}`}
                          >
                            Current
                          </span>
                        ) : null}
                      </div>

                      <div>
                        <p className="text-sm font-semibold tracking-[0.2em] text-slate-400 uppercase">
                          {experience.companyType}
                        </p>
                        <h3 className="mt-3 text-[1.7rem] font-semibold tracking-tight text-slate-50">
                          {experience.role}
                        </h3>
                        <p className="mt-1 text-base text-slate-300">{experience.company}</p>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:w-[23rem]">
                      <ExperienceMeta
                        label="Timeline"
                        value={experience.dates}
                        className={theme.meta}
                      />
                      <ExperienceMeta
                        label="Location"
                        value={experience.location}
                        className={theme.meta}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {experience.stack.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.stack}`}
                      >
                        {item}
                      </span>
                    ))}

                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-slate-200 uppercase sm:ml-auto">
                      View Details
                      <ChevronDown />
                    </span>
                  </div>
                </summary>

                <div className="experience-panel relative border-t border-slate-800 px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
                  <div className="grid gap-4 lg:grid-cols-[0.3fr_0.7fr]">
                    <div>
                      <div className="rounded-[1.55rem] border border-slate-800 bg-slate-950/72 p-5">
                        <p className="text-xs font-semibold tracking-[0.22em] text-slate-400 uppercase">
                          Scope
                        </p>
                        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                          {experience.summary}
                        </p>
                      </div>
                    </div>

                    <ul className="grid gap-3">
                      {experience.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 rounded-[1.45rem] border border-slate-800 bg-slate-950/82 px-4 py-4 text-sm leading-7 text-slate-300"
                        >
                          <span
                            className={`mt-2 size-2 rounded-full ${theme.marker} shrink-0`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
              );
            })}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 py-4">
          <SectionHeader
            eyebrow="Projects"
            title="Projects."
            copy="A few selected projects covering visualization, machine learning, and LLM evaluation."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {featuredProjects.map((project, index) => {
              const theme = projectThemes[index % projectThemes.length];

              return (
                <details
                  key={project.name}
                  className={`project-details surface-card relative overflow-hidden rounded-[2rem] ${
                    index === 0 ? "lg:min-h-[20rem]" : ""
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow}`}
                  />

                  <summary className="project-summary relative cursor-pointer list-none p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase ${theme.badge}`}
                        >
                          {project.category}
                        </span>

                        {project.href && project.label ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/72 px-3.5 py-2 text-xs font-semibold tracking-[0.14em] text-slate-100 uppercase transition hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-900"
                          >
                            <LinkIcon />
                            {project.label}
                          </a>
                        ) : null}
                      </div>

                      <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-slate-200 uppercase">
                        View Project
                        <ChevronDown />
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-4 text-base leading-8 text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.chip}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </summary>

                  <div className="project-panel relative border-t border-slate-800 px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
                    <ul className="grid gap-3">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 rounded-[1.35rem] border border-slate-800 bg-slate-950/82 px-4 py-4 text-sm leading-7 text-slate-300"
                        >
                          <span
                            className={`mt-2 size-2 rounded-full ${theme.marker} shrink-0`}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.chip}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                  </div>
                </details>
              );
            })}
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 py-4">
          <SectionHeader
            eyebrow="Capabilities"
            title="Skills."
            copy="Core technologies and tools."
          />

          <div className="skills-grid mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group, index) => {
              const theme = skillThemes[index % skillThemes.length];
              const isWide = group.name === "Cloud & Infrastructure";

              return (
              <article
                key={group.name}
                className={`skill-card surface-card relative overflow-hidden rounded-[1.85rem] p-6 ${isWide ? "xl:col-span-2" : ""}`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-r ${theme.glow}`}
                />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className={`size-2.5 rounded-full ${theme.marker}`} />
                    <h3 className="text-xl font-semibold text-slate-50">{group.name}</h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`skill-chip rounded-full border px-3 py-1.5 text-sm font-medium ${theme.chip}`}
                    >
                      {item}
                    </span>
                  ))}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div id="education" className="scroll-mt-24">
            <SectionHeader
              eyebrow="Education"
              title="Education."
              copy="Academic background and coursework."
            />

            <div className="mt-8 grid gap-5">
              {educationList.map((item) => (
                <article
                  key={item.degree}
                  className="surface-card rounded-[1.75rem] p-6 sm:p-7"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-slate-50">
                        {item.degree}
                      </h3>
                      <p className="mt-2 text-lg text-slate-300">{item.school}</p>
                    </div>
                    <div className="whitespace-nowrap rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-semibold text-slate-300">
                      {item.gpa}
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium tracking-[0.16em] text-slate-400 uppercase">
                    {item.dates}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    Coursework: {item.coursework}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader
              eyebrow="Leadership & Recognition"
              title="Leadership and recognition."
              copy="Selected leadership, research, and achievements."
            />

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {spotlightItems.map((item) => (
                <article key={item.title} className="surface-card rounded-[1.75rem] p-6">
                  <p className="text-xs font-semibold tracking-[0.24em] text-slate-400 uppercase">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold leading-8 text-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
                    >
                      {item.label}
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-4">
          <div className="surface-card rounded-[2rem] px-8 py-7 text-center sm:px-10">
            <p className="mx-auto max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              Open to connecting about software problems, product engineering, and full-time
              opportunities. Feel free to reach out through any of the links above.
            </p>
          </div>
        </section>
      </main>

    </div>
  );
}

function ExperienceMeta({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className: string;
}) {
  return (
    <div className={`rounded-[1.35rem] border p-4 ${className}`}>
      <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-slate-300/80 uppercase">
        {label}
      </p>
      <p className="mt-3 text-sm font-semibold leading-6">{value}</p>
    </div>
  );
}

function ChevronDown() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="experience-chevron size-4"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="size-3.5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.667 4.167H15.833V8.333"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path
        d="M8.333 11.667L15.417 4.583"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path
        d="M15 11.667V13.5C15 14.881 13.881 16 12.5 16H6.5C5.119 16 4 14.881 4 13.5V7.5C4 6.119 5.119 5 6.5 5H8.333"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-4xl">
      <span className="section-kicker">{eyebrow}</span>
      <h2 className="balance mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{copy}</p>
    </div>
  );
}
