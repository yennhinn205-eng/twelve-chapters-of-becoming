import { createFileRoute } from "@tanstack/react-router";
import { PhilosophyPage } from "@/components/site/philosophy";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/philosophy")({
  head: () =>
    pageHead(
      "Nền tảng triết lý: Genius & Synarchy",
      "Hai tầng triết lý nền tảng: Genius & Synarchy và Human Development. Từ tiềm năng độc bản đến phát triển năng lực và đồng kiến tạo giá trị.",
    ),
  component: PhilosophyPage,
});
