import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/contact")({
  head: () => pageHead("Liên hệ", "Tìm hiểu hệ thống giáo dục và trạng thái chương trình."),
  component: ContactPage,
});
