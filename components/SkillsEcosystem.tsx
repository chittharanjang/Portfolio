import { ECOSYSTEM_DIAGRAM, PROFILE } from '@/data/portfolio';

export default function SkillsEcosystem() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="skills-h">Skills, education and ecosystem</h2>
          <p className="t-lead muted mt-3 max-w-[56ch]">
            Core capabilities, academic background, certifications, and the platforms across my work.
          </p>
        </div>

        <div className="grid items-start gap-6">
          <div className="span-6 flex flex-col gap-4">
            <div className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)]/45 p-4">
              <h3 className="text-[18px] font-medium text-[var(--ink)]">
                Top skills &amp; focus areas
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.topSkills.map((skill) => (
                  <span key={skill} className="tag-pill">
                    {skill}
                  </span>
                ))}
                {PROFILE.domainFocus.map((domain) => (
                  <span key={domain} className="tag-pill">
                    {domain}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1 rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--bg)] p-4">
                <h3 className="text-[18px] font-medium text-[var(--ink)]">
                  Education
                </h3>
                <p className="mt-2 font-medium text-[16px] text-[var(--ink)]">
                  {PROFILE.education.school}
                </p>
                <p className="mt-1 text-[15px] text-[var(--ink)]">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-1 text-[14px] text-[var(--muted)]">
                  {PROFILE.education.period}
                </p>
              </div>

              <div className="flex-1 rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--bg)] p-4">
                <h3 className="text-[18px] font-medium text-[var(--ink)]">
                  Certifications &amp; awards
                </h3>
                <ul className="mt-2 space-y-1.5 text-[15px] text-[var(--ink)]">
                  {PROFILE.certifications.map((cert) => (
                    <li key={cert}>Certification: {cert}</li>
                  ))}
                  {PROFILE.awards.map((award) => (
                    <li key={award}>{award}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--bg)] p-4">
              <h3 className="text-[18px] font-medium text-[var(--ink)]">
                Languages
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span key={lang} className="tag-pill">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="span-6 start-7">
            <div className="ecosystem-panel">
              <h3 className="text-[18px] font-medium text-[var(--ink)]">
                Partner &amp; platform ecosystem
              </h3>
              <p className="mt-1 text-[15px] text-[var(--muted)]">
                Enterprise AI, cloud data, and workflow platforms from my partnership and delivery work.
              </p>
              <div
                className="dg mt-4"
                data-diagram={JSON.stringify(ECOSYSTEM_DIAGRAM)}
                data-icon-base="/assets/icons"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
