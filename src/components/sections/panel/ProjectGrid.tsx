"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { projectsCopy } from "@/data/content";
import Head from "./Head";
import Reveal from "./Reveal";

const FIRST = 3;
/** A 12-column rhythm: 5 / 3 / 4, repeating. */
const SPANS = ["lg:col-span-5", "lg:col-span-3", "lg:col-span-4"];

/**
 * The project list in plain HTML ("Project 001…"), right after
 * the 3D cards: every project readable without WebGL, and by search engines.
 */
export default function ProjectGrid() {
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.slice(0, FIRST);
  return (
    <Reveal id="project-list" label="project-list-heading" className="mx-auto max-w-[1800px] px-[var(--bp-gut)] pt-[clamp(6rem,14vh,10rem)]">
      <Head id="project-list-heading" eyebrow={projectsCopy.eyebrow} heading={projectsCopy.heading} />
      <ul className="mt-[clamp(3rem,6vw,5rem)] grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
        {shown.map((project, i) => {
          const cover = project.shots[0];
          return (
            <li key={project.slug} data-reveal className={SPANS[i % 3]}>
              <article>
                <img
                  src={cover.card}
                  width={cover.width}
                  height={cover.height}
                  alt={cover.alt}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full rounded-[clamp(0.5rem,1vw,0.9rem)] bg-soot object-cover"
                />
                <p className="label-mono mt-5 flex justify-between text-steel">
                  <span>Project {String(i + 1).padStart(3, "0")}</span>
                  <span>{project.category}</span>
                </p>
                <h3 className="display mt-3 text-[clamp(1.8rem,2.4vw,2.6rem)] text-bone">{project.name}</h3>
                <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-[1.55] text-ink-mute">{project.summary}</p>
              </article>
            </li>
          );
        })}
      </ul>
      {!all && projects.length > FIRST && (
        <div className="mt-12 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="btn-ghost">
            Load more <span aria-hidden>+</span>
          </button>
        </div>
      )}
    </Reveal>
  );
}
