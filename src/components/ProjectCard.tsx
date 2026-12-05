"use client";

import { Author } from "@/components/Author";
import { Categories } from "@/components/Categories";
import { PROJECTS_QUERYResult } from "@/sanity/types";
import { PublishedAt } from "@/components/PublishedAt";
import { SkillIcon } from "@/components/SkillIcon";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "framer-motion";

export function ProjectCard(
  props: PROJECTS_QUERYResult[0] & { priority?: boolean }
) {
  const {
    title,
    author,
    mainImage,
    publishedAt,
    categories,
    technologies,
    priority = false
  } = props;
  const prefersReducedMotion = useReducedMotion();

  return (
    <Link
      className="group block rounded-2xl text-black dark:text-white focus-dashed"
      href={`/projects/${props.slug!.current}`}
    >
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35 }}
        className="bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 flex flex-col gap-0 rounded-2xl overflow-hidden"
      >
        {mainImage ? (
          <div className="relative w-full aspect-[16/9] overflow-hidden">
            <Image
              src={urlFor(mainImage).width(800).height(450).url()}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              alt={mainImage.alt || title || ""}
              priority={priority}
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="flex flex-col gap-3 p-6">
          <div className="flex flex-wrap gap-2">
            <Categories categories={categories} />
          </div>
          <h2 className="font-display text-2xl text-pretty font-semibold tracking-heading capitalize text-black dark:text-white transition-opacity duration-200 group-hover:opacity-70">
            {title}
          </h2>
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 label-mono text-black/65 dark:text-white/65">
              {technologies.map((tech) => (
                <span key={tech._id} className="inline-flex items-center gap-1.5">
                  <SkillIcon icon={tech.icon} />
                  {tech.name}
                </span>
              ))}
            </div>
          )}
          <div className="flex items-center gap-x-6 pt-1">
            <Author author={author} />
            <PublishedAt publishedAt={publishedAt} />
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
