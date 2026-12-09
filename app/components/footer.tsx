import SnowToggle from "./snow-toggle";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mb-16">
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <ul className="font-sm flex flex-col space-y-2 space-x-0 text-neutral-600 md:flex-row md:space-y-0 md:space-x-4 dark:text-neutral-300">
          <li>
            <a
              className="flex items-center transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
              rel="noopener noreferrer me"
              target="_blank"
              href="https://www.linkedin.com/in/giselle-garcia-barroso/"
              data-umami-event="footer-linkedin"
            >
              <ArrowIcon />
              <span className="ml-2 h-7">
                LinkedIn<span className="sr-only"> (opens in new tab)</span>
              </span>
            </a>
          </li>
          <li className="hidden">
            <a
              className="flex items-center transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
              rel="noopener noreferrer"
              target="_blank"
              href="https://vercel.com/templates/next.js/portfolio-starter-kit"
              data-umami-event="footer-view-source"
            >
              <ArrowIcon />
              <span className="ml-2 h-7">
                view source<span className="sr-only"> (opens in new tab)</span>
              </span>
            </a>
          </li>
        </ul>
        <SnowToggle />
      </div>
      <p className="mt-8 hidden text-neutral-600 dark:text-neutral-300">
        © {new Date().getFullYear()} MIT Licensed
      </p>
    </footer>
  );
}
