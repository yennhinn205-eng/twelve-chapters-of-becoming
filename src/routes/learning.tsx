import { createFileRoute } from "@tanstack/react-router";
import { LearningPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/learning")({
  head: () =>
    pageHead(
      "Cách tiếp cận giáo dục",
      "Năm triết lý giáo dục, thực hành, phản tư và vận dụng trong cuộc sống.",
    ),
  component: LearningPage,
});
