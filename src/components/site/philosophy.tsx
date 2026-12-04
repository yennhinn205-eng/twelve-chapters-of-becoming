import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { developmentalPrinciples, philosophyArticle } from "@/lib/philosophy-content";
import { useLanguage } from "./language";
import { PhilosophyExperience } from "./philosophy-experience";

export function PhilosophyFoundation({ showLink = true }: { showLink?: boolean }) {
  const { t, language } = useLanguage();
  return (
    <section className="foundation-band" aria-labelledby="foundation-title">
      <div className="container">
        <div className="foundation-heading">
          <div>
            <div className="eyebrow">{t("Nền tảng của chúng tôi", "Our foundation")}</div>
            <h2 id="foundation-title">
              {t("Hai tầng triết lý nền tảng.", "Two foundational philosophies.")}
            </h2>
          </div>
          <p>
            {t(
              "Từ nhận diện tiềm năng cá nhân đến kiến tạo hệ sinh thái phát triển con người.",
              "From recognizing individual potential to creating an ecosystem for human development.",
            )}
          </p>
        </div>
        <div className="foundation-layers">
          <div className="foundation-layer">
            <div className="foundation-label">
              <span>01</span>
              {t("Triết lý tư tưởng", "Ideological philosophy")}
            </div>
            <h3>
              Genius <span>&amp;</span> Synarchy
            </h3>
            <div className="foundation-concepts">
              <div>
                <h4>Genius</h4>
                <p>
                  {t(
                    "Tiềm năng và năng lực độc bản. Mỗi người có một cấu trúc năng lực, phẩm chất và phương thức tạo ra giá trị riêng — không phải một khuôn mẫu để trở thành giống người khác.",
                    "Unique potential and capabilities. Each person has their own capability structure, qualities and way of creating value — not a template for becoming like someone else.",
                  )}
                </p>
              </div>
              <div>
                <h4>Synarchy</h4>
                <p>
                  {t(
                    "Nguyên lý đồng kiến tạo. Những năng lực khác biệt kết nối, bổ trợ và cùng tạo giá trị trong một hệ thống minh bạch, tự chủ, tương hỗ và có trách nhiệm.",
                    "The principle of co-creation. Different capabilities connect, complement one another and create value within a transparent, autonomous, reciprocal and responsible system.",
                  )}
                </p>
              </div>
            </div>
            <p className="foundation-maxim">Synarchy begins with Genius.</p>
          </div>
          <div className="foundation-layer">
            <div className="foundation-label">
              <span>02</span>
              {t("Triết lý phát triển", "Developmental philosophy")}
            </div>
            <h3>Human Development</h3>
            <p>
              {t(
                "Cầu nối giữa tiềm năng cá nhân và khả năng đồng kiến tạo ở cấp độ tập thể. Tiềm năng cần được nhận diện, nuôi dưỡng và phát triển thành năng lực thông qua học tập, trải nghiệm và những điều kiện phù hợp.",
                "The bridge between individual potential and collective co-creation. Potential needs to be recognized, nurtured and developed into capability through learning, experience and suitable conditions.",
              )}
            </p>
            <ol className="foundation-principles">
              {developmentalPrinciples.map((principle, index) => (
                <li key={principle[1]}>
                  <span>0{index + 1}</span>
                  {principle[language === "vi" ? 0 : 1]}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div
          className="foundation-flow"
          aria-label={t("Mối quan hệ giữa các khái niệm", "Relationship between the concepts")}
        >
          <div>
            <strong>Genius</strong>
            <span>{t("Nhận diện tiềm năng", "Recognize potential")}</span>
          </div>
          <ArrowRight aria-hidden="true" />
          <div>
            <strong>Human Development</strong>
            <span>{t("Phát triển năng lực", "Develop capabilities")}</span>
          </div>
          <ArrowRight aria-hidden="true" />
          <div>
            <strong>Synarchy</strong>
            <span>{t("Kết nối & đồng kiến tạo", "Connect & co-create")}</span>
          </div>
        </div>
        <div className="foundation-bottom">
          <p>
            {t(
              "Ba khái niệm tương tác và bổ trợ lẫn nhau — không phải một chuỗi phát triển tuyến tính hay công thức cố định. Life Skills Education cung cấp nền tảng năng lực thiết yếu để hành trình này trở thành thực tiễn.",
              "The three concepts interact and support one another — not a linear sequence or fixed formula. Life Skills Education provides the essential capabilities that bring this journey into practice.",
            )}
          </p>
          {showLink && (
            <Button variant="editorialOutline" className="foundation-button" asChild>
              <Link to="/philosophy">
                {t("Đọc nền tảng triết lý", "Read our foundational philosophy")}
                <ArrowUpRight size={16} />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**"))
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*") && part.endsWith("*"))
          return <em key={index}>{part.slice(1, -1)}</em>;
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

export function PhilosophyPage() {
  const { t, language } = useLanguage();
  const blocks = philosophyArticle[language].slice(3);
  const sections = blocks.flatMap((block, index) =>
    block.kind === "heading" && block.level === 2
      ? [{ text: block.text, id: `philosophy-part-${index}` }]
      : [],
  );
  return (
    <>
      <PhilosophyExperience />
      <details className="philosophy-full-essay">
        <summary className="container">{t("Bài viết đầy đủ: Hai tầng triết lý nền tảng", "Full essay: Two foundational philosophies")}</summary>
      <div className="container philosophy-editorial">
        <aside className="philosophy-contents">
          <div className="eyebrow">{t("Trong bài viết", "In this essay")}</div>
          <nav aria-label={t("Mục lục triết lý", "Philosophy contents")}>
            {sections.map((section, index) => (
              <a key={section.id} href={`#${section.id}`}>
                <span>0{index + 1}</span>
                {[
                  t("Triết lý tư tưởng", "Ideological philosophy"),
                  t("Triết lý phát triển", "Developmental philosophy"),
                  t("Mối quan hệ giữa hai tầng", "The relationship"),
                  t("Niềm tin nền tảng", "Our foundational belief"),
                ][index] ?? section.text}
              </a>
            ))}
          </nav>
          <Link to="/framework" className="text-link">
            {t("Khám phá khung năng lực", "Explore the framework")}
            <ArrowUpRight size={14} />
          </Link>
        </aside>
        <article className="philosophy-article">
          {blocks.map((block, index) => {
            if (block.kind === "heading")
              return block.level === 2 ? (
                <h2 id={`philosophy-part-${index}`} key={index}>
                  {block.text}
                </h2>
              ) : (
                <h3 key={index}>{block.text}</h3>
              );
            if (block.kind === "list")
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>
                      <InlineText text={item} />
                    </li>
                  ))}
                </ul>
              );
            return (
              <p key={index}>
                <InlineText text={block.text} />
              </p>
            );
          })}
        </article>
      </div>
      </details>
    </>
  );
}
