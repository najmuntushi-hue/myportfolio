<<<<<<< HEAD

=======
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
export const instant = false;
import Link from "next/link";
import { notFound } from "next/navigation";

const projects = {
  "bazar-dor": {
    name: "Bazar Dor",
<<<<<<< HEAD
    category: "E-commerce Web Application",
    stack: ["Next.js", "React", "Tailwind CSS", "Better Auth", "MongoDB"],
    description:
      "Bazar Dor is a product browsing platform designed to help users explore products and product information through a modern and responsive interface.",
    live: "https://bazar-dor-liart.vercel.app/",
    github: "https://github.com/najmuntushi-hue/bazardor",
=======
    category: "Web Application",
    stack: ["Next.js", "React", "Tailwind CSS", "Better Auth"],
    description:
      "A product browsing application designed to display product information through a modern and responsive interface.",
    live: "https://bazar-dor-liart.vercel.app/",
    github: "https://github.com/najmuntushi-hue/bazar-dor",
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
    challenges: [
      "Creating responsive layouts for different screen sizes.",
      "Organizing product categories and application routes.",
      "Integrating authentication and database functionality.",
    ],
    improvements: [
      "Improve search and product filtering.",
      "Complete and test authentication workflows.",
      "Improve accessibility and loading performance.",
    ],
  },
<<<<<<< HEAD

=======
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
  "dev-stack": {
    name: "Dev Stack",
    category: "Technology Platform",
    stack: ["React", "JavaScript", "Tailwind CSS", "DaisyUI"],
    description:
<<<<<<< HEAD
      "Dev Stack is a technology discovery platform for browsing developer technologies and useful development tools.",
=======
      "A technology discovery platform for browsing developer technologies and tools.",
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
    live: "https://jazzy-jelly-8cb5f7.netlify.app/",
    github: "https://github.com/najmuntushi-hue/dev-stack",
    challenges: [
      "Creating reusable React components.",
      "Displaying technology information clearly.",
      "Maintaining responsive layouts.",
    ],
    improvements: [
      "Add more technology categories.",
      "Improve filtering and navigation.",
      "Add additional learning resources.",
    ],
  },
<<<<<<< HEAD

=======
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
  "fit-log": {
    name: "FitLog",
    category: "Fitness Application",
    stack: ["Next.js", "React", "Tailwind CSS"],
    description:
<<<<<<< HEAD
      "FitLog is a fitness application focused on organizing workouts and tracking fitness activities.",
=======
      "A fitness application project focused on organizing workouts and tracking fitness activities.",
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
    live: "https://fit-log-blond.vercel.app/",
    github: "https://github.com/najmuntushi-hue/fit-log",
    challenges: [
      "Structuring the application pages.",
      "Designing a clear workout interface.",
      "Managing application data.",
    ],
    improvements: [
<<<<<<< HEAD
      "Add workout history and progress summaries.",
      "Improve the user experience.",
      "Expand workout management features.",
    ],
  },

  "wedplan": {
    name: "WedPlan",
    category: "Wedding Planning Application",
    stack: ["Next.js", "React", "Tailwind CSS", "Better Auth"],
    description:
      "WedPlan is a wedding planning platform that connects customers and vendors. It includes account registration, Google login, profile management and role-based dashboards.",
    live: "https://wedplan-client-wine.vercel.app/",
    github: "",
    challenges: [
      "Implementing email and password authentication.",
      "Integrating Google login.",
      "Managing customer and vendor registration.",
      "Implementing role-based dashboard access.",
      "Handling profile image uploads.",
    ],
    improvements: [
      "Improve the customer and vendor experience.",
      "Add more wedding planning features.",
      "Improve dashboard usability and responsiveness.",
    ],
  },

  "booknook": {
    name: "BookNook",
    category: "Online Library Application",
    stack: ["React", "JavaScript", "REST API"],
    description:
      "BookNook is a small online library application where users can explore books, borrow books for a selected number of days, view borrowed books and return them.",
    live: "https://booknook-client-ten.vercel.app/",
    github: "https://github.com/najmuntushi-hue/booknook-client",
    challenges: [
      "Displaying books by category.",
      "Implementing the book borrowing functionality.",
      "Managing borrowed book information.",
      "Implementing the return book functionality.",
    ],
    improvements: [
      "Add more book categories and collections.",
      "Improve book search and filtering.",
      "Enhance the borrowing history interface.",
=======
      "Complete and verify the live deployment.",
      "Add workout history and progress summaries.",
      "Improve the user experience.",
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
    ],
  },
};

type ProjectSlug = keyof typeof projects;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(projects, slug)) {
    notFound();
  }

  const project = projects[slug as ProjectSlug];

  return (
    <main className="section">
      <div className="container">
        <Link className="text-link" href="/#projects">
          ← Back to Projects
        </Link>

        <div className="section-heading" style={{ marginTop: 35 }}>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="heading-description">
            Detailed overview of the project, its technologies,
            challenges and future plans.
          </p>
        </div>

        <article className="info-card">
          <h2>Project Description</h2>
          <p>{project.description}</p>

          <h2>Main Technology Stack</h2>
          <div className="tech-tags">
            {project.stack.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <h2>Challenges Faced</h2>
          <ul>
            {project.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>

          <h2>Potential Improvements & Future Plans</h2>
          <ul>
            {project.improvements.map((improvement) => (
              <li key={improvement}>{improvement}</li>
            ))}
          </ul>

          <div className="button-group">
            {project.live && (
              <a
                className="btn btn-primary"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Visit Live Project ↗
              </a>
            )}

<<<<<<< HEAD
            {project.github && (
              <a
                className="btn btn-secondary"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub Repository ↗
              </a>
            )}
          </div>
=======
            <a
              className="btn btn-secondary"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Repository ↗
            </a>
          </div>

          {!project.live && (
            <p className="small-note">
              A verified live project URL has not been added yet.
            </p>
          )}
>>>>>>> 453b1ee8fe033d7bc7ff33a78dd871d860364a84
        </article>
      </div>
    </main>
  );
}
