import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/courses_/understanding-yourself")({
  head: () =>
    pageHead(
      "Hiểu bản thân — Khóa học được đề xuất",
      "Understanding Yourself là ý tưởng khóa nền tảng đang phát triển, chưa mở đăng ký.",
    ),
  component: CoursePage,
});
