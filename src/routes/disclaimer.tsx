import { createFileRoute } from "@tanstack/react-router";
import { DisclaimerPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/disclaimer")({
  head: () =>
    pageHead(
      "Giới hạn dịch vụ giáo dục",
      "Phạm vi dịch vụ giáo dục, trách nhiệm của người học và nguồn hỗ trợ tâm lý, y tế khẩn cấp tại Việt Nam.",
    ),
  component: DisclaimerPage,
});
