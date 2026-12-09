import {
  Briefcase,
  CalendarCheck,
  CloudRain,
  CloudSun,
  Earth,
  FileText,
  FlaskConical,
  Gauge,
  GraduationCap,
  Landmark,
  Leaf,
  type LucideIcon,
  Map as MapIcon,
  MessagesSquare,
  Microscope,
  PencilRuler,
  Presentation,
  ScrollText,
  SearchCheck,
  Sheet,
  TestTube,
} from "lucide-react";

type Skill = { label: string; icon: LucideIcon };

const categories: { title: string; items: Skill[] }[] = [
  {
    title: "Environmental Compliance",
    items: [
      { label: "Developing SWPPP and WPCP", icon: ScrollText },
      { label: "BMP Inspection", icon: SearchCheck },
      { label: "Creating Training Presentations", icon: Presentation },
      { label: "Knowledgeable of Map Design", icon: MapIcon },
    ],
  },
  {
    title: "Field & Technical",
    items: [
      { label: "Environmental Inspections", icon: Leaf },
      { label: "pH Testing", icon: FlaskConical },
      { label: "Turbidity Testing", icon: TestTube },
      { label: "Equipment Calibration", icon: Gauge },
      { label: "QPE Inspections", icon: CloudRain },
      { label: "Weather Monitoring", icon: CloudSun },
      { label: "Laboratory Report Review", icon: Microscope },
    ],
  },
  {
    title: "Professional",
    items: [
      { label: "Client Communication", icon: MessagesSquare },
      { label: "Technical Documentation", icon: FileText },
      { label: "Training & Mentoring", icon: GraduationCap },
      { label: "Project Coordination", icon: CalendarCheck },
      { label: "Regulatory Reporting", icon: Landmark },
    ],
  },
  {
    title: "Other",
    items: [
      { label: "ArcGIS", icon: Earth },
      { label: "Bluebeam", icon: PencilRuler },
      { label: "Microsoft Office", icon: Briefcase },
      { label: "Excel", icon: Sheet },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-12">
      <h2 className="mb-8 text-2xl font-semibold tracking-tighter">Skills</h2>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {categories.map((category) => (
          <div key={category.title}>
            <h3 className="mb-3 text-lg font-medium tracking-tight">
              {category.title}
            </h3>
            <ul role="list" className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-sm text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
                >
                  <item.icon
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-neutral-500 dark:text-neutral-400"
                    strokeWidth={2}
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
