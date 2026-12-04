import { storyChapters, storyStats } from "@/lib/story-content";
import { storySummaries } from "@/lib/story-summaries";
import { Plus } from "lucide-react";
import { useLanguage } from "./language";

const actNames: Record<string, { vi: string; en: string }> = {
  I: { vi: "Khởi nguồn", en: "Origins" },
  II: { vi: "Va chạm đời sống", en: "Meeting real life" },
  III: { vi: "Hệ tư tưởng", en: "A philosophy takes shape" },
  IV: { vi: "Sứ mệnh hiện tại", en: "The present mission" },
};
import dreamCloseup from "@/assets/dream-drawing-closeup.jpg.asset.json";
import dreamOverview from "@/assets/dream-drawing-overview.jpg.asset.json";

function DreamDrawing() {
  const { t } = useLanguage();
  return (
    <figure className="story-figure">
      <div className="eyebrow">{t("Hiện vật lưu giữ • Tư liệu gốc", "Kept artefact • Original document")}</div>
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

export function StorySection() {
  const { t, language } = useLanguage();
  return (
    <section className="story-band" aria-labelledby="story-title">
      <div className="container">
        <div className="story-heading">
          <div className="eyebrow">{t("Câu chuyện của chúng tôi", "Our story")}</div>
          <h2 id="story-title">
            {t("Một ước mơ bắt đầu từ những điều rất nhỏ.", "A dream that began with very small things.")}
          </h2>
          <p>
            {t(
              "Có những ước mơ không bắt đầu bằng việc ta biết mình sẽ trở thành ai. Chúng thường nảy mầm từ một câu hỏi khiến ta tò mò đến mất ngủ, một cuộc gặp gỡ để lại nhiều trăn trở, hay một khoảnh khắc ta nhận ra thế giới quanh mình vẫn còn nhiều điều có thể làm dịu dàng và tốt đẹp hơn.",
              "Some dreams don't begin with knowing who we will become. They sprout from a question that keeps us up at night, an encounter that leaves us wondering, or a moment when we realise the world around us can still be made gentler and better.",
            )}
          </p>
          <blockquote>
            {t(
              "Làm sao để mỗi người đều có cơ hội lớn lên trọn vẹn đúng với con người thật của mình?",
              "How can every person have the chance to grow fully into who they truly are?",
            )}
          </blockquote>
        </div>
        <div className="story-stats">
          {storyStats.map((s) => (
            <div key={s.value}>
              <strong>{s.value}</strong>
              <p>{language === "en" ? s.en : s.vi}</p>
            </div>
          ))}
        </div>
        <details className="story-chapters">
          <summary>{t("Đọc trọn câu chuyện — 12 chương", "Read the full story — 12 chapters")}</summary>
          {language === "en" && (
            <p className="story-note">The full story is currently available in Vietnamese.</p>
          )}
          <div className="story-list">
            {storyChapters.map((c, ci) => {
              const [num, ...rest] = c.title.split(". ");
              const name = rest.join(". ");
              const act = actNames[c.act];
              const newAct = ci === 0 || storyChapters[ci - 1]?.act !== c.act;
              const summary = storySummaries[ci];
              return (
                <div key={c.title}>
                  {newAct && act && (
                    <div className="story-act">
                      <span>{t("Hồi", "Act")} {c.act}</span>
                      {language === "en" ? act.en : act.vi}
                    </div>
                  )}
                  <details className="story-chapter">
                    <summary>
                      <span className="story-num">{num}</span>
                      <div className="min-w-0">
                        <h3 className="story-title">{name}</h3>
                        {summary && (
                          <p className="story-summary">{language === "en" ? summary.en : summary.vi}</p>
                        )}
                        <span className="story-cue">
                          <span className="story-cue-open">{t("Đọc chương", "Read chapter")}</span>
                          <span className="story-cue-close">{t("Thu gọn", "Collapse")}</span>
                          <Plus size={14} />
                        </span>
                      </div>
                    </summary>
                    <div className="story-body">
                      {c.p.map((para, i) =>
                        para.figure ? (
                          <DreamDrawing key={i} />
                        ) : para.q ? (
                          <blockquote key={i}>{para.t}</blockquote>
                        ) : (
                          <p key={i}>{para.t}</p>
                        ),
                      )}
                    </div>
                  </details>
                </div>
              );
            })}
          </div>
        </details>
      </div>
    </section>
  );
}
