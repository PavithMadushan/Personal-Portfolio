
import { projects } from "@/lib/data";

export function buildPortfolioContext(): string {
  const projectContext = projects
    .map((project) => {
      const insights =
        project.keyInsights
          ?.map((insight) => {
            const details = insight.details?.length
              ? `\nDetails:\n${insight.details
                  .map((detail) => `- ${detail}`)
                  .join("\n")}`
              : "";

            return `
### ${insight.title}
${insight.description}${details}`;
          })
          .join("\n") || "No additional insights are available.";

      return `
## ${project.title}
Category: ${project.category}

Description:
${project.description}

Technologies:
${project.technologies.join(", ")}

Key Insights:
${insights}

${project.liveUrl ? `Live URL: ${project.liveUrl}` : ""}
${project.githubUrl ? `GitHub URL: ${project.githubUrl}` : ""}
`;
    })
    .join("\n\n");

  return `
# Portfolio Owner

Name: Pavith Rajapaksha

Professional title: Software Engineer

Introduction:
An innovative Software Engineer who transforms ideas into impactful
digital solutions through creative thinking, clean code, and modern
technologies.

Contact:
Email: pavithmadushan@gmail.com

GitHub:
https://github.com/PavithMadushan

LinkedIn:
https://www.linkedin.com/in/pavith-rajapaksha-275b671b2/

# Portfolio Projects

${projectContext}
`;
}
