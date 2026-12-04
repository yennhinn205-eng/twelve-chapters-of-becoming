import { createFileRoute } from "@tanstack/react-router";
import { LifeSkillsPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/framework_/life-skills")({
  head: () =>
    pageHead("Life Skills", "Khám phá 8 nhóm năng lực kỹ năng sống và ba trụ cột chương trình."),
  component: LifeSkillsPage,
});
