
export const instant = false;

import Link from "next/link";
import { notFound } from "next/navigation";

type Project = {
  name: string;
  category: string;
  stack: string[];
  description: string;
  live: string;
  github: string;
  serverGithub?: string;
  challenges: string[];
  improvements: string[];
};

const projects: Record<string, Project> = {
  "bazar-dor": {
    name: "Bazar Dor",
    category: "E-commerce Web Application",
    stack: ["Next.js", "React", "Tailwind CSS", "Better Auth", "MongoDB"],
    description:
      "Bazar Dor is an e-commerce web application designed to make online shopping easier. Users can explore products, browse categories, and search for their desired items.",
    live: "https://bazar-dor-liart.vercel.app/",
    github: "https://github.com/najmuntushi-hue/bazardor",
    challenges: [
      "Building a responsive e-commerce interface.",
      "Integrating product data from REST APIs.",
      "Implementing user authentication.",
    ],
    improvements: [
      "Add more advanced product filtering.",
      "Improve shopping cart functionality.",
      "Enhance overall user experience.",
    ],
  },

  "dev-stack": {
    name: "Dev Stack",
    category: "Technology Discovery Platform",
    stack: ["React", "JavaScript", "Tailwind CSS", "DaisyUI"],
    description:
      "Dev Stack is a technology discovery platform where users can explore different technologies, learn about their features, and discover useful development tools.",
    live: "https://jazzy-jelly-8cb5f7.netlify.app/",
    github: "https://github.com/najmuntushi-hue/dev-stack",
    challenges: [
      "Creating reusable React components.",
      "Designing a responsive layout.",
      "Organizing technology data dynamically.",
    ],
    improvements: [
      "Add more technology categories.",
      "Introduce user reviews and ratings.",
      "Improve search and filtering.",
    ],
  },

  "fit-log": {
    name: "FitLog",
    category: "Fitness Application",
    stack: ["Next.js", "React", "Tailwind CSS"],
    description:
      "FitLog is a fitness application that helps users manage workout plans and keep track of their fitness activities.",
    live: "https://fit-log-blond.vercel.app/",
    github: "https://github.com/najmuntushi-hue/fit-log",
    challenges: [
      "Developing a structured workout interface.",
      "Managing application data.",
      "Creating responsive pages.",
    ],
    improvements: [
      "Add workout progress tracking.",
      "Introduce fitness statistics.",
      "Improve dashboard features.",
    ],
  },

  wedplan: {
    name: "WedPlan",
    category: "Wedding Planning Application",
    stack: ["Next.js", "React", "Tailwind CSS", "Better Auth"],
    description:
      "WedPlan is a wedding planning platform that connects customers with vendors. It includes authentication, vendor registration, customer features, and role-based dashboards.",
    live: "https://wedplan-client-wine.vercel.app/",
    github: "https://github.com/najmuntushi-hue/wedplan-client",
    serverGithub: "https://github.com/najmuntushi-hue/wedplan-server",
    challenges: [
      "Implementing role-based authentication.",
      "Building customer and vendor dashboards.",
      "Connecting frontend and backend APIs.",
    ],
    improvements: [
      "Add more vendor management features.",
      "Improve booking and payment functionality.",
      "Enhance dashboard analytics.",
    ],
  },

  booknook: {
    name: "BookNook",
    category: "Online Library Application",
    stack: ["React", "JavaScript", "REST API"],
    description:
      "BookNook is an online library application where users can explore books, borrow books for selected days, view borrowed books, and return them.",
    live: "https://booknook-client-ten.vercel.app/",
    github: "https://github.com/najmuntushi-hue/booknook-client",
    serverGithub: "https://github.com/najmuntushi-hue/booknook-server",
    challenges: [
      "Implementing book borrowing functionality.",
      "Managing borrowed book information.",
      "Integrating frontend with backend APIs.",
    ],
    improvements: [
      "Add book reviews and ratings.",
      "Improve book search functionality.",
      "Add reading history and recommendations.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Portfolio
        </Link>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900 md:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            {project.category}
          </p>

          <h1 className="mb-5 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
            {project.name}
          </h1>

          <p className="mb-8 leading-8 text-gray-600 dark:text-gray-300">
            {project.description}
          </p>

          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Technologies Used
          </h2>

          <div className="mb-8 flex flex-wrap gap-3">
            {project.stack.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              >
                {technology}
              </span>
            ))}
          </div>

          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Challenges
          </h2>

          <ul className="mb-8 list-disc space-y-2 pl-6 text-gray-600 dark:text-gray-300">
            {project.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>

          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Future Improvements
          </h2>

          <ul className="mb-8 list-disc space-y-2 pl-6 text-gray-600 dark:text-gray-300">
            {project.improvements.map((improvement) => (
              <li key={improvement}>{improvement}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4 border-t border-gray-200 pt-6 dark:border-gray-700">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Live Project ↗
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800"
            >
              GitHub Repository ↗
            </a>

            {project.serverGithub && (
              <a
                href={project.serverGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800"
              >
                Server GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
