"use client";

import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { ProjectData } from "@/types";

interface ProjectCardProps {
  project: ProjectData;
  onClick?: (project: ProjectData) => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const { title, description, technologies, thumbnail, demoUrl, repoUrl, category } = project;

  const handleCardClick = () => {
    onClick?.(project);
  };

  return (
    <div onClick={handleCardClick} className="group cursor-pointer block h-full">
      <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
              {category}
            </span>
          </div>
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3 flex-1">
            {description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          {(demoUrl || repoUrl) && (
            <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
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
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
                >
                  <Github size={16} />
                  Code
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
