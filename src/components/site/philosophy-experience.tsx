import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Compass, Network, Sparkles, MessageCircleQuestion } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { philosophyPillars, philosophyComparisons, philosophyPrinciples } from "@/lib/philosophy-experience-content";
import { useLanguage } from "./language";

const pillarIcons = [Sparkles, Compass, Network];

export function PhilosophyExperience() {
  const { t, language } = useLanguage();
  return (
    <>
      <section className="container philosophy-opening">
        <div className="breadcrumb"><Link to="/">{t("Trang chủ", "Home")}</Link> / {t("Triết lý", "Philosophy")}</div>
        <div className="eyebrow">{t("Nền tảng tư tưởng", "Foundational philosophy")}</div>
        <h1>{t("Giáo dục không phải là đúc ra những bản sao hoàn hảo.", "Education is not about producing perfect copies.")}</h1>
        <p>{t("Chúng ta dành nhiều năm để học cách chạy nhanh hơn trong cuộc đua của người khác, nhưng lại ít khi dừng lại để hỏi:", "We spend years learning to run faster in someone else’s race, yet rarely pause to ask:")} <em>{t("Mình thực sự có cấu trúc năng lực gì, và mình muốn kiến tạo cuộc sống như thế nào?", "What is my own capability structure, and what kind of life do I want to create?")}</em></p>
        <a href="#philosophy-ecosystem" className="philosophy-scroll" aria-label={t("Khám phá hệ tư tưởng", "Explore the philosophy")}><ArrowDown size={20} /></a>
      </section>

      <section className="philosophy-experience-band" id="philosophy-ecosystem">
        <div className="container">
          <div className="philosophy-section-heading">
            <div className="eyebrow">01 / {t("Cấu trúc tư tưởng", "The philosophy ecosystem")}</div>
            <h2>Genius · Human Development · Synarchy</h2>
            <p>{t("Ba khái niệm này không phải là một công thức tuyến tính gồm các bước cố định, mà là một hệ sinh thái tương tác: nơi nhận diện cá nhân, quá trình rèn luyện và sự kết nối tập thể luôn nâng đỡ lẫn nhau.", "These concepts are not a linear formula with fixed steps, but an interacting ecosystem: individual recognition, deliberate development and collective connection continually support one another.")}</p>
          </div>
          <Tabs defaultValue="genius" className="philosophy-pillar-layout">
            <TabsList className="philosophy-orbit" aria-label={t("Ba trụ cột tư tưởng", "Three philosophical pillars")}>
              <svg viewBox="0 0 340 340" aria-hidden="true"><circle cx="170" cy="170" r="114" /><path d="M170 56 L60 245 L280 245 Z" /></svg>
              <span className="philosophy-orbit-center" aria-hidden="true">{t("Hệ sinh thái", "An ecosystem")}<strong>{t("Phát triển", "of development")}</strong></span>
              {philosophyPillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? Compass;
                return <TabsTrigger key={pillar.id} value={pillar.id} className={`philosophy-node philosophy-node-${index}`}><Icon size={18} /><span>{pillar.label}</span></TabsTrigger>;
              })}
            </TabsList>
            <div className="philosophy-pillar-panels">
              {philosophyPillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? Compass;
                return <TabsContent key={pillar.id} value={pillar.id} className="philosophy-pillar-panel">
                  <div className="eyebrow"><Icon size={16} />{pillar.tag[language]}</div>
                  <h3>{pillar.title[language]}</h3>
                  <p>{pillar.description[language]}</p>
                  <blockquote>“{pillar.takeaway[language]}”</blockquote>
                </TabsContent>;
              })}
            </div>
          </Tabs>
        </div>
      </section>

      <section className="container section">
        <div className="philosophy-section-heading">
          <div className="eyebrow">02 / {t("Sự dịch chuyển góc nhìn", "A shift in perspective")}</div>
          <h2>{t("Từ tích lũy kỹ năng sang phát triển con người.", "From accumulating skills to developing people.")}</h2>
        </div>
        <table className="philosophy-comparison">
          <thead><tr><th scope="col">{t("Khía cạnh", "Aspect")}</th><th scope="col">{t("Giáo dục kỹ năng truyền thống", "Traditional skills education")}</th><th scope="col">{t("Triết lý Life Skills & Human Development", "Life Skills & Human Development philosophy")}</th></tr></thead>
          <tbody>{philosophyComparisons.map((row) => <tr key={row.aspect.en}>
            <th scope="row">{row.aspect[language]}</th>
            <td><span className="comparison-mobile-label">{t("Giáo dục kỹ năng truyền thống", "Traditional skills education")}</span>{row.traditional[language]}</td>
            <td><span className="comparison-mobile-label">Life Skills &amp; Human Development</span>{row.ours[language]}</td>
          </tr>)}</tbody>
        </table>
      </section>

      <section className="philosophy-experience-band">
        <div className="container philosophy-principles-layout">
          <div className="philosophy-section-heading">
            <div className="eyebrow">03 / {t("Nguyên lý vận hành", "Guiding principles")}</div>
            <h2>{t("Năm nền tảng định hình cách chúng tôi thiết kế giáo dục.", "Five foundations that shape our educational approach.")}</h2>
          </div>
          <Accordion type="single" collapsible defaultValue="01" className="philosophy-accordion">
            {philosophyPrinciples.map((principle) => <AccordionItem key={principle.number} value={principle.number}>
              <AccordionTrigger className="philosophy-principle-trigger"><span className="principle-number">{principle.number}</span><span className="principle-heading"><strong>{principle.title[language]}</strong><span>{principle.summary[language]}</span></span></AccordionTrigger>
              <AccordionContent className="philosophy-principle-body">
                <p>{principle.detail[language]}</p>
                <div className="philosophy-reflection"><div><MessageCircleQuestion size={18} /><span>{t("Gợi ý tự phản tư", "A reflection prompt")}</span></div><p>“{principle.reflection[language]}”</p></div>
              </AccordionContent>
            </AccordionItem>)}
          </Accordion>
        </div>
      </section>

      <section className="container section">
        <div className="philosophy-section-heading">
          <h2>{t("Triết lý chỉ thực sự sống khi đi vào đời sống.", "Philosophy comes alive through everyday life.")}</h2>
          <p>{t("Khám phá cách chúng tôi chuyển hóa hệ tư tưởng này thành hệ thống năng lực cụ thể và phương pháp thực hành hàng ngày.", "Explore how this philosophy becomes a concrete capability framework and everyday practice.")}</p>
        </div>
        <div className="two-columns philosophy-next">
          <div className="concept-block"><div className="eyebrow">{t("Hệ thống hóa", "A structured framework")}</div><h3>{t("Từ tư tưởng đến 36 năng lực thành phần", "From philosophy to 36 sub-competencies")}</h3><p>{t("Xem cách hai chiều Hướng vào và Hướng ra được cấu trúc hóa thành bản đồ phát triển chi tiết (Bản v1.0).", "See how the inward and outward dimensions form a detailed development map (v1.0 working draft).")}</p><Button variant="editorialOutline" asChild><Link to="/framework">{t("Khám phá Khung năng lực", "Explore the framework")}<ArrowUpRight /></Link></Button></div>
          <div className="concept-block"><div className="eyebrow">{t("Trải nghiệm thực tế", "Learning in practice")}</div><h3>{t("Cách chúng tôi đồng hành cùng người học", "How we accompany learners")}</h3><p>{t("Tìm hiểu mô hình lớp học phản tư, nguyên tắc ranh giới và định hướng khóa học nền tảng sắp ra mắt.", "Discover reflective learning, boundary principles and the proposed foundation course.")}</p><Button variant="editorialOutline" asChild><Link to="/learning">{t("Tìm hiểu Cách học", "Explore our approach")}<ArrowUpRight /></Link></Button></div>
        </div>
      </section>
    </>
  );
}