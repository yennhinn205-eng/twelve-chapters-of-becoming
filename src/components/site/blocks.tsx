import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Info, Plus } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { figureTilt } from "@/lib/figure-tilt";
import { gaps, philosophies, navItems } from "@/lib/site-content";
import { useLanguage } from "./language";
import reflection from "@/assets/reflection-study.jpg.asset.json";
import capabilityArchitecture from "@/assets/human-capability-architecture.png.asset.json";
export { PhilosophyFoundation as PhilosophySection } from "./philosophy";
export function SectionHeading({
  label,
  title,
  index,
}: {
  label: string;
  title: string;
  index?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
      </div>
      {index && <span className="section-index">{index}</span>}
    </div>
  );
}
export function PageIntro({
  title,
  description,
  label,
}: {
  title: string;
  description: string;
  label: string;
}) {
  const { t } = useLanguage();
  return (
    <div className="container page-intro">
      <div className="breadcrumb">
        <Link to="/">{t("Trang chủ", "Home")}</Link> / {label}
      </div>
      <div className="eyebrow">{label}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
function GapMotif({ index }: { index: number }) {
  if (index === 0)
    return (
      <svg className="gap-motif" viewBox="0 0 56 32" fill="none" aria-hidden="true">
        <line className="motif-a" x1="4" y1="8" x2="22" y2="8" />
        <line className="motif-b" x1="28" y1="16" x2="50" y2="16" />
        <line className="motif-c" x1="12" y1="24" x2="34" y2="24" />
      </svg>
    );
  if (index === 1)
    return (
      <svg className="gap-motif" viewBox="0 0 56 32" fill="none" aria-hidden="true">
        <line x1="4" y1="16" x2="20" y2="16" />
        <line x1="36" y1="16" x2="52" y2="16" />
        <circle className="motif-dot" cx="20" cy="16" r="3" fill="currentColor" />
      </svg>
    );
  return (
    <svg className="gap-motif" viewBox="0 0 56 32" fill="none" aria-hidden="true">
      <circle className="motif-ring" cx="20" cy="16" r="9" />
      <circle cx="42" cy="16" r="3" fill="currentColor" />
    </svg>
  );
}
type GapItem = (typeof gaps)["vi"]["items"][number];
function GapCard({ index, item }: { index: number; item: GapItem }) {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const n = `0${index + 1}`;
  return (
    <article
      className={`gap-item${flipped ? " is-flipped" : ""}`}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${n}: ${item.title}`}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((v) => !v);
        }
      }}
    >
      <div className="gap-flip">
        <div className="gap-face gap-front">
          <div className="gap-top">
            <span className="gap-number">{n}</span>
            <GapMotif index={index} />
          </div>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <div className="gap-footer">
            <span>{t("Khoảng trống", "The Gap")}</span>
            <span>{t("Xem chuyển hóa ↻", "See our shift ↻")}</span>
          </div>
        </div>
        <div className="gap-face gap-back" aria-hidden={!flipped}>
          <span className="gap-label">
            {n} / {t("SỰ CHUYỂN HÓA", "THE SHIFT")}
          </span>
          <h3>{item.shiftTitle}</h3>
          <p>{item.shiftBody}</p>
          <p className="gap-shift">
            <strong>{t("Chuyển hóa:", "Shift:")}</strong> {item.shift}
          </p>
          <div className="gap-footer">
            <span>
              {t("Góc nhìn", "Perspective")} {n}
            </span>
            <span>{t("Lật lại ↺", "Flip back ↺")}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
export function GapsSection() {
  const { language, t } = useLanguage();
  const content = gaps[language];
  return (
    <section className="section gaps-section container" aria-labelledby="gaps-title">
      <div className="gaps-heading">
        <h2 className="gaps-title" id="gaps-title">
          {content.title}
        </h2>
        <span className="section-index">01 / {t("Góc nhìn", "The perspective")}</span>
      </div>
      <div className="gaps-grid">
        {content.items.map((item, i) => (
          <GapCard key={i} index={i} item={item} />
        ))}
      </div>
    </section>
  );
}
export function ConceptVisual() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const targetScale = useMotionValue(1);
  const spring = { stiffness: 180, damping: 24, mass: 0.8 };
  const rotateX = useSpring(targetX, spring);
  const rotateY = useSpring(targetY, spring);
  const scale = useSpring(targetScale, spring);
  const resetTilt = () => {
    targetX.set(0);
    targetY.set(0);
    targetScale.set(1);
  };
  return (
    <figure className="concept-visual">
      <motion.div
        className="concept-card"
        style={{ rotateX, rotateY, scale }}
        onPointerMove={(event) => {
          if (
            reducedMotion ||
            event.pointerType !== "mouse" ||
            !window.matchMedia("(hover: hover) and (pointer: fine)").matches
          )
            return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const tilt = figureTilt(
            event.clientX - bounds.left,
            event.clientY - bounds.top,
            bounds.width,
            bounds.height,
          );
          targetX.set(tilt.rotateX);
          targetY.set(tilt.rotateY);
          targetScale.set(1.015);
        }}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
      >
        <div className="visual-top">
          <span>{t("KIẾN TRÚC NĂNG LỰC CON NGƯỜI", "HUMAN CAPABILITY ARCHITECTURE")}</span>
          <span>FIG. 01</span>
        </div>
        <img
          className="concept-image"
          src={capabilityArchitecture.url}
          alt={t(
            "Kiến trúc năng lực con người: Human Capability kết nối Life Skills, Human Development, Human Agency và Integration trên nền tảng Genius và Synergy.",
            "Human capability architecture: Human Capability connects Life Skills, Human Development, Human Agency and Integration, grounded in Genius and Synergy.",
          )}
          fetchPriority="high"
        />
      </motion.div>
      <figcaption className="visual-bottom">
        <strong>
          {t("Hướng vào để vững vàng.", "Look inward to stand firm.")}
          <br />
          <em>{t("Hướng ra để kiến tạo.", "Reach outward to create.")}</em>
        </strong>
      </figcaption>
    </figure>
  );
}
export function DraftNotice() {
  const { t } = useLanguage();
  return (
    <div className="notice">
      <Info size={14} />
      <p>
        {t(
          "Human Development Framework · Bản đang phát triển v1.0. Cấu trúc và đặc tả tiếp tục được chuẩn hóa; chưa tuyên bố đã được kiểm định khoa học.",
          "Human Development Framework · Working draft v1.0. Structure and specifications are still being refined; no claim of scientific validation is made.",
        )}
      </p>
    </div>
  );
}
export function FrameworkSection() {
  const { t } = useLanguage();
  return (
    <section className="section framework-band">
      <div className="container">
        <SectionHeading
          label={t("Khung phát triển con người", "The human development framework")}
          title={t(
            "Hai chiều kích phát triển. Một hệ thống giáo dục.",
            "Two dimensions of development. One educational system.",
          )}
          index="04"
        />
        <div className="dimensions">
          <div className="dimension">
            <div className="dimension-label">
              <span>{t("CHIỀU HƯỚNG RA", "OUTWARD DIMENSION")}</span>
              <ArrowUpRight size={16} />
            </div>
            <h3>Life Skills</h3>
            <p>
              {t(
                "Phát triển năng lực để sống, học tập, làm việc và tương tác với thế giới.",
                "Develop capacities to live, learn, work and interact with the world.",
              )}
            </p>
            <Link className="text-link" to="/framework/life-skills">
              {t("Khám phá kỹ năng sống", "Explore Life Skills")}
              <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="dimension">
            <div className="dimension-label">
              <span>{t("CHIỀU HƯỚNG VÀO", "INWARD DIMENSION")}</span>
              <ArrowUpRight size={16} />
            </div>
            <h3>Human Development</h3>
            <p>
              {t(
                "Phát triển năng lực nền tảng để hiểu bản thân, tự chủ và phát triển toàn diện.",
                "Develop foundational capacities for self-understanding, autonomy and integrated development.",
              )}
            </p>
            <Link className="text-link" to="/framework/human-development">
              {t("Khám phá phát triển con người", "Explore Human Development")}
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="metrics">
          {[
            ["8", t("Nhóm năng lực Life Skills", "Life Skills competency groups")],
            ["4", t("Cụm Human Development", "Human Development clusters")],
            ["9", t("Miền Human Development", "Human Development domains")],
            ["36", t("Năng lực thành phần · bản nháp", "Sub-competencies · working draft")],
          ].map(([number, label]) => (
            <div className="metric" key={number}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <DraftNotice />
      </div>
    </section>
  );
}
export function Principles() {
  const { language } = useLanguage();
  return (
    <div className="principles">
      {philosophies.map((p, i) => (
        <details key={p[1]} className="principle">
          <summary>
            <span>0{i + 1}</span>
            <span>{p[language === "vi" ? 0 : 1]}</span>
            <Plus size={16} />
          </summary>
          <p>{p[language === "vi" ? 2 : 3]}</p>
        </details>
      ))}
    </div>
  );
}
export function CourseFeature() {
  const { t } = useLanguage();
  return (
    <div className="course-feature">
      <img
        className="course-image"
        src={reflection.url}
        alt={t(
          "Ảnh minh họa: viết suy ngẫm trong sổ tay.",
          "Illustrative photograph of reflective writing in a notebook.",
        )}
        loading="lazy"
      />
      <div>
        <span className="status-label">
          {t("Đang phát triển · Chưa mở đăng ký", "In development · Not open for enrollment")}
        </span>
        <h3>{t("Hiểu bản thân", "Understanding Yourself")}</h3>
        <p>
          {t(
            "Ý tưởng khóa học nền tảng hướng đến khám phá bản thân, những giá trị quan trọng và định hướng phát triển của mỗi người.",
            "A proposed foundation course exploring self-understanding, personal values and individual development direction.",
          )}
        </p>
        <div className="course-type">
          {t("KHÓA HỌC NỀN TẢNG ĐƯỢC ĐỀ XUẤT", "PROPOSED FOUNDATION COURSE")}
        </div>
        <Button variant="editorialOutline" asChild>
          <Link to="/courses/understanding-yourself">
            {t("Tìm hiểu khóa học", "Explore the course")}
            <ArrowUpRight size={14} />
          </Link>
        </Button>
      </div>
    </div>
  );
}
export function Resources() {
  const { t } = useLanguage();
  const resources = [
    {
      to: navItems[1].to,
      category: t("KHUNG NĂNG LỰC", "FRAMEWORK"),
      title: t("Từ kỹ năng đến năng lực con người", "From skills to human capability"),
      copy: t(
        "Khám phá hai chiều phát triển trong một hệ thống giáo dục.",
        "Explore two dimensions of development within one educational system.",
      ),
    },
    {
      to: "/philosophy" as const,
      category: t("TRIẾT LÝ", "PHILOSOPHY"),
      title: t("Mỗi người có một cách riêng để phát triển", "An individual way of becoming"),
      copy: t(
        "Tìm hiểu Genius, Synarchy và hai tầng triết lý phát triển con người.",
        "Discover Genius, Synarchy and the two layers of human development philosophy.",
      ),
    },
    {
      to: navItems[2].to,
      category: t("HỌC TẬP & THỰC HÀNH", "LEARNING & PRACTICE"),
      title: t(
        "Học để hiểu. Hiểu để phát triển.",
        "Learning to understand. Understanding to develop.",
      ),
      copy: t(
        "Năm triết lý nền tảng cho cách tiếp cận giáo dục của chúng tôi.",
        "Five philosophies at the foundation of our educational approach.",
      ),
    },
  ];
  return (
    <div className="resources-grid">
      {resources.map((r) => (
        <article className="resource" key={r.to}>
          <span>{r.category}</span>
          <h3>{r.title}</h3>
          <p>{r.copy}</p>
          <Link to={r.to} className="text-link">
            {t("Đọc thêm", "Read more")}
            <ArrowUpRight size={14} />
          </Link>
        </article>
      ))}
    </div>
  );
}
export function FinalInvitation() {
  const { t } = useLanguage();
  return (
    <section className="final-band">
      <div className="container">
        <div className="eyebrow">{t("Bắt đầu từ chính mình", "Begin with yourself")}</div>
        <h2>
          {t(
            "Hành trình phát triển bắt đầu từ việc thấu hiểu chính mình.",
            "Your journey of development begins with understanding yourself.",
          )}
        </h2>
        <Button variant="editorial" asChild>
          <Link to="/courses">
            {t("Khám phá khóa học", "Explore courses")}
            <ArrowUpRight size={15} />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function ContentSection({ children }: { children: ReactNode }) {
  return <section className="section container">{children}</section>;
}
