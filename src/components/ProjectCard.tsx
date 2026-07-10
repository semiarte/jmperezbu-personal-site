"use client";

import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { ProjectData } from "@/types";

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, technologies, thumbnail, demoUrl, repoUrl } = project;

  return (
    <a
      href={demoUrl}
      target="_blank"
    >
      <div className="group block h-full">
        <div className="flex flex-col md:flex-row rounded-md border border-slate-700 hover:bg-(--navy) hover:border-teal-400 transition-all duration-200 transform hover:-translate-y-1">
          {/* Thumbnail */}
          <div className="relative h-48 md:h-auto md:w-2/5 lg:w-[45%] overflow-hidden">
            <Image
              src={thumbnail}
              alt={title}
              fill
              className="object-cover p-2 rounded-xl"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 flex flex-col flex-1 md:w-3/5 lg:w-[55%]">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-semibold text-xl text-slate-300">{title}</h3>
              <ExternalLink className="text-slate-200" />
            </div>

            <p className="text-base md:text-lg text-slate-300 mb-4">
              {description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 text-xs font-medium bg-teal-900/20 text-teal-400 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Links */}
            {/* {(demoUrl || repoUrl) && (
              <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                {demoUrl && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                )}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                )}
              </div>
            )} */}
          </div>
        </div>
      </div>

    </a>
  );
}
