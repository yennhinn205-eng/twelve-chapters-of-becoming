import { Fragment, useEffect, useState } from "react";
import childrenTemple from "@/assets/children-temple.jpg.asset.json";
import childrenGathering from "@/assets/children-gathering.jpg.asset.json";
import childrenSmiles from "@/assets/children-smiles.jpg.asset.json";
import dreamCloseup from "@/assets/dream-drawing-closeup.jpg.asset.json";
import dreamOverview from "@/assets/dream-drawing-overview.jpg.asset.json";
import {
  storyChapters,
  storyStats,
  storyIntroduction,
  type StoryBlock,
  type StoryPhotoId,
  type StoryText,
} from "@/lib/story-content";
import { useLanguage } from "./language";

const actNames: Record<string, { vi: string; en: string }> = {
  I: { vi: "Khởi nguồn", en: "Origins" },
  II: { vi: "Va chạm đời sống", en: "Meeting real life" },
  III: { vi: "Hệ tư tưởng", en: "A philosophy takes shape" },
  IV: { vi: "Sứ mệnh hiện tại", en: "The present mission" },
};

const storyPhotos = {
  temple: { asset: childrenTemple, width: 720, height: 549, vi: "Các em nhỏ quây quần trong không gian chùa.", en: "Children gathered inside the temple." },
  gathering: { asset: childrenGathering, width: 720, height: 960, vi: "Một khoảnh khắc các em nhỏ ngồi cùng nhau.", en: "A moment of children sitting together." },
  smiles: { asset: childrenSmiles, width: 615, height: 496, vi: "Những nụ cười và nét hồn nhiên của các em nhỏ.", en: "The children’s smiles and playful expressions." },
} satisfies Record<StoryPhotoId, { asset: { url: string }; width: number; height: number; vi: string; en: string }>;

function StoryPhoto({ id }: { id: StoryPhotoId }) {
  const { language } = useLanguage();
  const photo = storyPhotos[id];
  return (
    <figure className={`story-figure story-photo${id === "gathering" ? " story-photo-portrait" : ""}`}>
      <img src={photo.asset.url} alt={photo[language]} loading="lazy" width={photo.width} height={photo.height} />
    </figure>
  );
}

function DreamDrawing() {
  const { t } = useLanguage();
  return (
    <figure className="story-figure story-artefact">
      <div className="story-artefact-heading">
        <div className="eyebrow">{t("Hiện vật lưu giữ • Tư liệu gốc", "Kept artefact • Original document")}</div>
        <h3>{t("Bản vẽ ước mơ thủ công trước giờ xuất phát", "The hand-made dream drawing before the journey")}</h3>
      </div>
      <div className="story-figure-grid">
        <img src={dreamCloseup.url} alt={t("Cận cảnh câu hỏi: Bạn là ai? Bạn có đang sống vì chính mình", "Close-up of the question: Who are you? Are you living for yourself?")} loading="lazy" width={591} height={737} />
        <img src={dreamOverview.url} alt={t("Toàn cảnh bản vẽ ước mơ thủ công", "Full view of the hand-made dream drawing")} loading="lazy" width={1920} height={1440} />
      </div>
      <figcaption>
        <strong>{t("Câu hỏi neo giữ bản sắc: “Bạn là ai? Bạn có đang sống vì chính mình”", "The anchoring question: “Who are you? Are you living for yourself?”")}</strong>
        {t(
          "Được đóng khung riêng bằng sợi dây kim tuyến bạc ở góc trái — nhắc nhở rằng mọi hành trình vươn ra thế giới đều phải bắt đầu từ sự tỉnh thức với chính bản thân mình.",
          "Framed separately with silver tinsel in the left corner — a reminder that every journey out into the world begins with awareness of oneself.",
        )}
      </figcaption>
    </figure>
  );
}

function StoryTextContent({ text }: { text: StoryText }) {
  if (typeof text === "string") return text;
  return text.map((part, index) => typeof part === "string" ? <Fragment key={index}>{part}</Fragment> : <strong key={index}>{part.strong}</strong>);
}

function StoryBlockContent({ block, chapterIndex, blockIndex }: { block: StoryBlock; chapterIndex: number; blockIndex: number }) {
  switch (block.type) {
    case "paragraph":
      return (
        <>
          <p className={blockIndex === 0 ? "story-chapter-lead" : undefined}><StoryTextContent text={block.text} /></p>
          {block.photo && <StoryPhoto id={block.photo} />}
        </>
      );
    case "quote":
      return <blockquote className={`story-quote story-quote-${block.variant ?? "lines"}`}><p><StoryTextContent text={block.text} /></p></blockquote>;
    case "figure":
      return <DreamDrawing />;
    case "pillars":
      return (
        <section className="story-pillars" aria-labelledby={`pillars-title-${chapterIndex}`}>
          <div className="story-pillars-heading">
            <h3 id={`pillars-title-${chapterIndex}`}>{block.title}</h3>
            <span>{block.subtitle}</span>
          </div>
          <ol>
            {block.items.map((item) => <li key={item.number}><span>{item.number}</span><p>{item.text}</p></li>)}
          </ol>
        </section>
      );
    case "concepts":
      return (
        <div className="story-concepts">
          {block.items.map((item) => <section key={item.title}><h3>{item.title}</h3><p>{item.text}</p></section>)}
        </div>
      );
    case "closing":
      return <div className="story-closing"><p>{block.en}</p><strong>{block.vi}</strong></div>;
  }
}

function chapterParts(title: string) {
  const [number, ...rest] = title.split(". ");
  return { number: number ?? "", name: rest.join(". ") };
}

export function StorySection() {
  const { t, language } = useLanguage();
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const sections = document.querySelectorAll<HTMLElement>(".story-chapter-section");
        let current = 0;
        sections.forEach((section, index) => {
          if (section.getBoundingClientRect().top <= window.innerHeight * 0.38) current = index;
        });
        setActiveChapter(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const active = storyChapters[activeChapter] ?? storyChapters[0]!;
  const activeParts = chapterParts(active.title);
  const activeAct = actNames[active.act]!;

  return (
    <section className="story-band" aria-labelledby="story-title">
      <div className="container">
        <div className="story-heading">
          <div className="eyebrow">{t("Câu chuyện của chúng tôi", "Our story")}</div>
          <h2 id="story-title">{storyIntroduction.title[language]}</h2>
          {storyIntroduction.paragraphs.map((paragraph, index) => <p key={index}>{paragraph[language]}</p>)}
          <StoryPhoto id="temple" />
        </div>
        <div className="story-stats">
          {storyStats.map((stat) => <div key={stat.value}><strong>{stat.value}</strong><p>{stat[language]}</p></div>)}
        </div>

        <div className="story-reading-layout">
          <aside className="story-sidebar">
            <div className="story-sidebar-current">
              <span className="story-act-badge">{t("Hồi", "Act")} {active.act}: {activeAct[language]}</span>
              <div className="story-sidebar-number"><strong>{activeParts.number}</strong><span>/ 12</span></div>
              <h3>{activeParts.name}</h3>
            </div>
            <nav aria-label={t("Mục lục 12 chương", "12-chapter contents")}>
              <p>{t("Mục lục 12 chương", "12-chapter contents")}</p>
              <ol>
                {storyChapters.map((chapter, index) => {
                  const parts = chapterParts(chapter.title);
                  return <li key={chapter.title}><a href={`#story-chapter-${index + 1}`} className={index === activeChapter ? "active" : undefined} aria-current={index === activeChapter ? "location" : undefined} onClick={() => setActiveChapter(index)}><span>{parts.number}</span>{parts.name}</a></li>;
                })}
              </ol>
            </nav>
          </aside>

          <div className="story-reading-column">
            <nav className="story-mobile-toc" aria-label={t("Mục lục chương trên di động", "Mobile chapter contents")}>
              <div><strong>{activeParts.number} / 12</strong><span>{activeParts.name}</span><small>{t("Hồi", "Act")} {active.act}</small></div>
              <ol>{storyChapters.map((chapter, index) => <li key={chapter.title}><a href={`#story-chapter-${index + 1}`} className={index === activeChapter ? "active" : undefined} aria-current={index === activeChapter ? "location" : undefined} aria-label={`${t("Chương", "Chapter")} ${index + 1}`} onClick={() => setActiveChapter(index)}>{String(index + 1).padStart(2, "0")}</a></li>)}</ol>
            </nav>
            {language === "en" && <p className="story-note">The full story is currently available in Vietnamese.</p>}
            <article className="story-article">
              {storyChapters.map((chapter, chapterIndex) => {
                const act = actNames[chapter.act]!;
                return (
                  <section className="story-chapter-section" id={`story-chapter-${chapterIndex + 1}`} key={chapter.title}>
                    <header>
                      <span>{t("Hồi", "Act")} {chapter.act} • {act[language]} — {t("Chương", "Chapter")} {String(chapterIndex + 1).padStart(2, "0")}</span>
                      <h2>{chapter.title}</h2>
                    </header>
                    <div className="story-prose">
                      {chapter.blocks.map((block, blockIndex) => <Fragment key={blockIndex}><StoryBlockContent block={block} chapterIndex={chapterIndex} blockIndex={blockIndex} /></Fragment>)}
                    </div>
                  </section>
                );
              })}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
