type Role = {
  title: string;
  org: string;
  dates: string;
  points: string[];
  tech?: string[];
};

const ROLES: Role[] = [
  {
    title: 'Full Stack Java Web Developer',
    org: 'Revature',
    dates: 'Oct 2026 – Present',
    points: [
      'Full-time, project-based training in full stack Java development, building team projects on deadlines.',
      'Built a console banking app in Java with a partner, using PostgreSQL for accounts and transactions and MongoDB for employee notes and logs.',
      'Built a React + TypeScript single-page stock tracker with a team of three; owned the API service layer, the shared types, and the asset detail page.',
      
    ],
    tech: ['Java 17', 'Spring Boot', 'Maven', 'PostgreSQL', 'MongoDB', 'React', 'TypeScript'],
  },
  {
    title: 'Community Support',
    org: 'Frontline social services',
    dates: 'Before Revature',
    points: [
      'Years of frontline work helping people through difficult situations: turning messy, high-stakes problems into clear next steps, documenting carefully, and following through.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-moss">
          Section 03
        </p>
        <h2 className="text-4xl font-bold text-ink sm:text-5xl">Experience</h2>

        <ol className="mt-12 max-w-3xl space-y-10 border-l-2 border-line pl-8">
          {ROLES.map((role) => (
            <li key={role.title} className="relative">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-rust bg-paper"
              />

              <div className="border border-line bg-surface p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-bold text-ink">{role.title}</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">
                    {role.dates}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-rust">{role.org}</p>

                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/75 marker:text-moss">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {role.tech && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-moss px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-moss"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
