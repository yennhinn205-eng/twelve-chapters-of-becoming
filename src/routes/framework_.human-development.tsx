import { createFileRoute } from "@tanstack/react-router";
import { HumanDevelopmentPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/framework_/human-development")({
  head: () =>
    pageHead(
      "Human Development",
      "Khung đang phát triển v1.0: 4 cụm, 9 miền và 36 năng lực thành phần.",
    ),
  component: HumanDevelopmentPage,
});
