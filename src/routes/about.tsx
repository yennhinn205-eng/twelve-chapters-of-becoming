import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Về chúng tôi",
      "Sứ mệnh, tầm nhìn và triết lý giáo dục kỹ năng sống và phát triển con người.",
    ),
  component: AboutPage,
});
