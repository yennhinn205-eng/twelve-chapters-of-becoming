import { createFileRoute } from "@tanstack/react-router";
import { CoursesPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/courses")({
  head: () =>
    pageHead(
      "Khóa học",
      "Khám phá các ý tưởng chương trình và trạng thái khóa học. Hiện chưa mở đăng ký.",
    ),
  component: CoursesPage,
});
