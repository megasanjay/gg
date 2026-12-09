import { Briefcase, Droplets, FileText, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Button } from "./button";

const focusAreas = [
  { icon: ShieldCheck, label: "Environmental Compliance" },
  { icon: Droplets, label: "Stormwater Management" },
  { icon: Leaf, label: "Environmental Science" },
];

export function Hero() {
  return (
    <section className="flex flex-col items-start gap-6 pb-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-3xl font-semibold tracking-tighter">
          Giselle Garcia
        </h1>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-neutral-600 dark:text-neutral-400">
          {focusAreas.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5">
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-lg text-neutral-800 dark:text-neutral-200">
          Environmental Systems graduate with hands-on experience in
          environmental compliance, stormwater management, construction and
          industrial inspections, SWPPP development, and water quality
          monitoring. Experienced in conducting field inspections and supporting
          regulatory compliance throughout California under the 2022
          Construction General Permit (CGP) and 2024 Caltrans Standard
          Specifications, Section 13.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/#experience" event="hero-view-experience">
            <Briefcase className="size-4" aria-hidden="true" />
            View My Experience
          </Button>
          <Button
            href="/resume.pdf"
            variant="secondary"
            newTab
            event="hero-view-resume"
          >
            <FileText className="size-4" aria-hidden="true" />
            View Resume<span className="sr-only"> (PDF)</span>
          </Button>
        </div>
      </div>
      <Image
        src="/cropped_image.jpg"
        alt="Giselle Garcia, Environmental Compliance and Stormwater Management Specialist"
        width={320}
        height={320}
        preload
        className="h-48 w-48 shrink-0 rounded-full border border-neutral-200 object-cover sm:h-56 sm:w-56 dark:border-neutral-800"
      />
    </section>
  );
}
