"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = {
  "/": {
    name: "home",
  },
  "/#about": {
    name: "about",
  },
  "/#experience": {
    name: "experience",
  },
  "/#projects": {
    name: "projects",
  },
  "/#skills": {
    name: "skills",
  },
  "/#certifications": {
    name: "certifications",
  },
  "/#field": {
    name: "in the field",
  },
};

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="-ml-[8px] mb-16 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          aria-label="Main"
          className="flex flex-row flex-nowrap items-start relative px-0 pb-0 overflow-x-auto scroll-pr-6 md:relative"
          id="nav"
        >
          <ul className="flex flex-row flex-nowrap space-x-0 pr-10">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <li key={path}>
                  <Link
                    href={path}
                    data-umami-event="nav-click"
                    data-umami-event-item={name}
                    aria-current={path === pathname ? "page" : undefined}
                    className="whitespace-nowrap transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1"
                  >
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
