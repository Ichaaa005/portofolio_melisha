import Reveal from "./Reveal";
import type { Skill } from "@/data/skills";
import PlaceholderBadge from "./PlaceholderBadge";

type SkillGroupsProps = {
  skills: Skill[];
};

export default function SkillGroups({ skills }: SkillGroupsProps) {
  const groups = new Map<string, Skill[]>();

  for (const skill of skills) {
    const category = skill.category?.trim() || "Lainnya";
    const group = groups.get(category) ?? [];
    group.push(skill);
    groups.set(category, group);
  }

  return (
    <div className="flex flex-col gap-10">
      {Array.from(groups.entries()).map(([category, items]) => (
        <section key={category} aria-label={category}>
          <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-3">
            <h3 className="font-display text-2xl text-wine">{category}</h3>
            <p className="text-xs uppercase tracking-wider text-muted">
              {items.length} {items.length === 1 ? "skill" : "skills"}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((skill) => (
              <Reveal key={skill.id} className="h-full">
                <div className="h-full rounded-xl border border-black/10 bg-white p-4 transition-colors hover:border-rose/40">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-semibold leading-6 text-wine">
                      {skill.name}
                    </h4>
                    <div className="flex shrink-0 items-center gap-2">
                      {skill.isPlaceholder && <PlaceholderBadge />}
                      {skill.projectCount !== undefined && (
                        <span className="text-xs text-muted">
                          {skill.projectCount} proyek
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div
                      className="flex gap-1"
                      aria-label={`Level ${skill.level} dari 5`}
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span
                          key={index}
                          className={`h-1.5 w-1.5 rounded-full ${
                            index < skill.level
                              ? "bg-rose"
                              : "border border-black/15"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted">
                      Level {skill.level}/5
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}