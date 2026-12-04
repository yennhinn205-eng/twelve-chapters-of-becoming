import { StorySection } from "@/components/site/story";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site/language";
import {
  ConceptVisual,
  GapsSection,
  PhilosophySection,
  FrameworkSection,
  SectionHeading,
  Principles,
  CourseFeature,
  Resources,
  FinalInvitation,
} from "@/components/site/blocks";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Hiểu bản thân. Phát triển tiềm năng.",
      "Khám phá nghịch lý kỹ năng và hệ thống giáo dục kết nối Life Skills với Human Development, giúp mỗi người hiểu bản thân và phát triển năng lực sống.",
    ),
  component: Index,
});
function Index() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero container">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">{t("Nghịch lý kỹ năng", "The Skills Paradox")}</div>
            <h1>
              {t(
                "Từ tiềm năng cá nhân",
                "From individual potential",
              )}
              <span className="question">
                {t(
                  " đến sự phát triển thịnh vượng của cộng đồng.",
                  " to the flourishing growth of the community.",
                )}
              </span>
            </h1>
            <p className="hero-copy">
              {t(
                "Khi thiếu đi sự thấu hiểu bản thân, càng nhiều kỹ năng đôi khi chỉ khiến ta chạy nhanh hơn trên một con đường không thuộc về mình. Chúng tôi xây dựng một kiến trúc phát triển con người toàn diện: nơi tri thức, kỹ năng và nội lực được tích hợp để mỗi cá nhân không chỉ thích nghi thụ động, mà có đủ bản lĩnh để tự định hướng và đồng kiến tạo giá trị.",
                "Without self-understanding, acquiring more skills often just makes us run faster down a path that isn't ours. We build a holistic human development architecture—integrating knowledge, skills, and inner strength so every individual can move beyond passive adaptation to self-directed agency and collective co-creation.",
              )}
            </p>
            <div className="hero-actions">
              <Button variant="editorial" asChild>
                <Link to="/framework">
                  {t("Khám phá khung năng lực", "Explore the framework")}
                  <ArrowUpRight size={14} />
                </Link>
              </Button>
              <Button variant="editorialOutline" asChild>
                <Link to="/courses">
                  {t("Khám phá khóa học", "Explore courses")}
                  <ArrowUpRight size={14} />
                </Link>
              </Button>
            </div>
            <Link to="/philosophy" className="hero-foundation-link">
              <span>{t("Nền tảng triết lý", "Philosophical foundation")}</span>
              <strong>Genius · Human Development · Synarchy</strong>
              <small>
                {t(
                  "Nhận diện tiềm năng · Nuôi dưỡng nội lực · Đồng kiến tạo tự chủ",
                  "Unique Potential · Inner Capacity · Autonomous Co-creation",
                )}
              </small>
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <ConceptVisual />
        </div>
        <div className="hero-note">
          <span>
            {t(
              "TÁI TƯ DUY GIÁO DỤC / NĂNG LỰC CON NGƯỜI / TƯƠNG LAI HỌC TẬP",
              "RETHINKING EDUCATION / HUMAN CAPABILITY / THE FUTURE OF LEARNING",
            )}
          </span>
          <a href="#gaps-title" aria-label={t("Đọc tiếp", "Continue reading")}>
            <ArrowDown size={14} />
          </a>
        </div>
      </section>
      <StorySection />
      <PhilosophySection />
      <GapsSection />
      <section className="statement-band">
        <div className="container">
          <div className="eyebrow">
            02 / {t("Một góc nhìn toàn diện hơn", "A more complete view")}
          </div>
          <h2>
            {t(
              "Một hệ thống giáo dục cần được thiết kế như thế nào để giúp con người phát triển toàn diện và bền vững?",
              "What kind of education can help people develop in a more whole, integrated and sustainable way?",
            )}
          </h2>
          <div className="statement-bottom">
            <p>
              {t(
                "Phát triển con người không chỉ là tích lũy thêm kỹ năng, mà còn là phát triển có kết nối giữa chiều hướng ra thế giới và chiều hướng vào bên trong.",
                "Human development is not only about acquiring more skills, but about the integrated development of both the outer and inner dimensions of life.",
              )}
            </p>
            <Link to="/framework" className="text-link">
              {t("Khám phá góc nhìn của chúng tôi", "Explore our perspective")}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <FrameworkSection />
      <section className="section container approach-layout">
        <div>
          <SectionHeading
            label={t("Cách tiếp cận giáo dục", "Our educational approach")}
            title={t(
              "Giáo dục là kiến tạo những điều kiện cho sự phát triển.",
              "Education is about creating the conditions for development.",
            )}
            index="05"
          />
          <Link to="/learning" className="text-link">
            {t("Tìm hiểu cách học", "Learn about our approach")}
            <ArrowUpRight size={14} />
          </Link>
        </div>
        <Principles />
      </section>
      <section className="section container">
        <SectionHeading
          label={t("Học tập & phát triển", "Learning & development")}
          title={t(
            "Bắt đầu hành trình khám phá bản thân.",
            "Begin your journey of self-discovery.",
          )}
          index="06"
        />
        <CourseFeature />
      </section>
      <section className="section container">
        <SectionHeading
          label={t("Tri thức & góc nhìn", "Knowledge & insights")}
          title={t("Những ý tưởng mở ra góc nhìn mới.", "Ideas that open new perspectives.")}
          index="07"
        />
        <Resources />
      </section>
      <section className="container community-row">
        <div>
          <div className="eyebrow">08 / {t("Cộng đồng học tập", "Learning community")}</div>
          <h2>{t("Phát triển trong sự kết nối.", "Growing through connection.")}</h2>
        </div>
        <div>
          <p>
            {t(
              "Chúng tôi đang phát triển định hướng cộng đồng học tập — nơi sự kết nối đi cùng tôn trọng khác biệt và ranh giới cá nhân. Hoạt động cụ thể sẽ được công bố khi được xác nhận.",
              "We are developing a learning community direction — where connection respects differences and personal boundaries. Specific activities will be announced once confirmed.",
            )}
          </p>
          <Link to="/community" className="text-link">
            {t("Tìm hiểu thêm", "Discover more")}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
      <FinalInvitation />
    </>
  );
}
