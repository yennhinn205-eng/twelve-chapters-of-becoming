import { createFileRoute } from "@tanstack/react-router";
import { KnowledgePage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/knowledge")({
  head: () =>
    pageHead(
      "Tri thức & góc nhìn",
      "Các góc nhìn nền tảng về phát triển con người, kỹ năng sống và giáo dục.",
    ),
  component: KnowledgePage,
});
