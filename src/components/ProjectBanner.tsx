"use client";

import { PROJECTS_QUERYResult } from "@/sanity/types";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";

export function ProjectBanner(
  props: PROJECTS_QUERYResult[0] & { index: number; priority?: boolean }
) {
  const { title, mainImage, categories, index, priority = false } = props;
  const isOdd = index % 2 === 1;

  return (
    <Link
      href={`/projects/${props.slug!.current}`}
      className={`group focus-dashed relative block h-[300px] w-full overflow-hidden rounded-2xl bg-black sm:h-[360px] md:h-[420px] md:w-[92%] md:rounded-3xl transition-transform duration-200 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100 ${
        isOdd ? "md:ml-0 md:mr-auto" : "md:mr-0 md:ml-auto"
      }`}
    >
      {mainImage ? (
        <Image
          src={urlFor(mainImage).width(1600).height(900).url()}
          fill
          sizes="(min-width: 1280px) 940px, (min-width: 768px) 92vw, 100vw"
          alt={mainImage.alt || title || ""}
          priority={priority}
          className="object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-black/80" />
      )}

      {/* base overlay — keeps text legible at rest */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-0" />

      {/* hover overlay — brand accent tint */}
      <div className="absolute inset-0 bg-hero-accent opacity-0 transition-opacity duration-300 group-hover:opacity-85" />

      {/* large index number — only on hover */}
      <span
        className={`font-display pointer-events-none absolute top-2 select-none text-8xl font-extrabold leading-none text-white opacity-0 transition-opacity duration-300 group-hover:opacity-20 sm:text-9xl ${
          isOdd ? "left-4 md:left-8" : "right-4 md:right-8"
        }`}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
        <h3 className="font-display text-2xl capitalize tracking-heading sm:text-3xl md:text-4xl font-bold">
          {title}
        </h3>
        {categories && categories.length > 0 && (
          <p className="mt-1.5 italic tracking-body text-white/80">
            {categories.map((category) => category.title).join(" · ")}
          </p>
        )}

        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-colors duration-200 group-hover:bg-black group-hover:text-white">
          View Project
          <LuChevronRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
