import fs from "fs";
import path from "path";
import { parseYamlFile } from "@/lib/contentLoader";
import { ExternalLink } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface ExperienceData {
  company: string;
  activity: string;
  url: string;
  position: string;
  period: string;
  description: string;
}

async function getExperienceData(): Promise<ExperienceData[]> {
  const yamlPath = path.join(process.cwd(), 'src', 'content', 'about', 'experience.yml');
  const yamlContent = fs.readFileSync(yamlPath, 'utf-8');
  const data = parseYamlFile(yamlContent);
  return (data.experience as ExperienceData[]) || [];
}

async function Experience() {
  const experience = await getExperienceData();

  return (
      <section
        id="experience"
        aria-label="Work experience section"
        className="py-20 px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Experience Section */}
          <ScrollReveal>
            <h2 className="text-4xl font-semibold mb-12">Experience</h2>
          </ScrollReveal>

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div               
                    className="rounded-md p-6 md:p-8 border border-slate-700 hover:bg-(--dark-navy) hover:border-teal-400 transition-all duration-200 transform hover:-translate-y-1"
                  >
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-12">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-slate-200 text-3xl font-semibold">{exp.company}</h3> 
                          <ExternalLink className="text-slate-200" />
                        </div>
                        <p className="text-lg text-slate-400">{exp.activity}</p>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3 mb-3.5">
                          <p className="font-medium text-xl text-slate-300">{exp.position}</p>
                          <span className="px-4 py-2 rounded-full bg-teal-900/20 text-teal-400 text-xs font-medium whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-lg text-slate-300">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
  );
}

export default Experience;
