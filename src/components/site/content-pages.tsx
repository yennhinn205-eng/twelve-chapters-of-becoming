import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LifeBuoy, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clusters, disclaimerContent, lifeGroups, supportContacts } from "@/lib/site-content";
import { useLanguage } from "./language";
import {
  PageIntro,
  PhilosophySection,
  FrameworkSection,
  DraftNotice,
  Principles,
  CourseFeature,
  Resources,
  ContentSection,
  FinalInvitation,
  SectionHeading,
} from "./blocks";
export function AboutPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Về chúng tôi", "About us")}
        title={t(
          "Hiểu bản thân. Phát triển tiềm năng.",
          "Understand yourself. Develop your potential.",
        )}
        description={t(
          "Life Skills & Human Development Education là định hướng giáo dục kỹ năng sống và phát triển con người, đặt sự tự chủ của người học ở trung tâm.",
          "Life Skills & Human Development Education brings life skills and human development together, placing learner autonomy at the center.",
        )}
      />
      <PhilosophySection />
      <ContentSection>
        <div className="two-columns">
          <div className="reading">
            <h2>{t("Sứ mệnh", "Our mission")}</h2>
            <p>
              {t(
                "Trang bị cho con người những năng lực cần thiết để hiểu bản thân, chăm sóc đời sống, xây dựng các mối quan hệ lành mạnh, tư duy độc lập và chủ động tham gia vào xã hội.",
                "Equip people with essential capacities to understand themselves, care for their lives, build healthy relationships, think independently and actively participate in society.",
              )}
            </p>
          </div>
          <div className="reading">
            <h2>{t("Tầm nhìn", "Our vision")}</h2>
            <p>
              {t(
                "Góp phần kiến tạo một xã hội nơi mỗi người có khả năng tự nhận thức, tự chủ, phát triển bản thân, kết nối lành mạnh và chủ động kiến tạo cuộc sống.",
                "Contribute to a society where everyone can develop self-awareness, autonomy, personal growth and healthy connections, and take an active role in shaping their lives.",
              )}
            </p>
          </div>
        </div>
      </ContentSection>
      <ContentSection>
        <SectionHeading
          label={t("Triết lý giáo dục", "Educational philosophy")}
          title={t(
            "Người học là chủ thể của hành trình phát triển.",
            "The learner is the agent of their development.",
          )}
        />
        <Principles />
      </ContentSection>
      <FinalInvitation />
    </>
  );
}
export function FrameworkPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Khung năng lực", "Framework")}
        title={t(
          "Hai chiều phát triển, kết nối trong một hệ thống.",
          "Two dimensions of development. One connected system.",
        )}
        description={t(
          "Life Skills và Human Development là hai cổng của cùng một hệ thống giáo dục. Mỗi người có thể tiếp cận cả hai; đây không phải cách phân loại người học.",
          "Life Skills and Human Development are two gateways into one educational system. Everyone can access both; they are not categories of learners.",
        )}
      />
      <FrameworkSection />
      <PhilosophySection />
      <ContentSection>
        <SectionHeading
          label={t("Kiến trúc giáo dục", "Educational architecture")}
          title={t(
            "Từ triết lý đến thực hành giáo dục.",
            "From philosophy to educational practice.",
          )}
        />
        <div className="group-grid">
          {[
            [t("Triết lý", "Philosophy"), t("Tổ chức tin vào điều gì?", "What do we believe?")],
            [
              t("Khung năng lực", "Competency framework"),
              t("Năng lực nào cần phát triển?", "Which capacities should be developed?"),
            ],
            [
              t("Kiến trúc chương trình", "Curriculum architecture"),
              t("Năng lực thành chương trình học ra sao?", "How do competencies become curricula?"),
            ],
            [
              t("Thiết kế học tập", "Learning design"),
              t("Học, thực hành và phản tư thế nào?", "How do learners practice and reflect?"),
            ],
            [
              t("Vận hành giáo dục", "Educational operations"),
              t("Triển khai và cải tiến thế nào?", "How do we deliver and improve?"),
            ],
          ].map(([title, body], i) => (
            <div className="group-item" key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="section-footnote">
          {t(
            "Kiến trúc định hướng; từ điển năng lực, thiết kế học tập và tài liệu vận hành chưa hoàn thiện. Crosswalk giữa các cấu trúc năng lực chưa được xác lập đầy đủ.",
            "A guiding architecture; the competency dictionary, learning designs and operations documents are not complete. The crosswalk between competency structures is unfinished.",
          )}
        </p>
      </ContentSection>
    </>
  );
}
export function LifeSkillsPage() {
  const { t, language } = useLanguage();
  return (
    <>
      <PageIntro
        label="Life Skills"
        title={t(
          "Năng lực để sống và tương tác với thế giới.",
          "Capacities to live and engage with the world.",
        )}
        description={t(
          "Chiều hướng ra: phát triển năng lực để sống, học tập, làm việc và xây dựng những mối quan hệ lành mạnh.",
          "The outward dimension: develop capacities to live, learn, work and build healthy relationships.",
        )}
      />
      <ContentSection>
        <SectionHeading
          label={t("8 nhóm năng lực", "8 competency groups")}
          title={t("Một nền tảng cho cuộc sống chủ động.", "A foundation for an active life.")}
        />
        <div className="group-grid">
          {lifeGroups.map((g, i) => (
            <div className="group-item" key={g[1]}>
              <span>0{i + 1}</span>
              <h3>{g[language === "vi" ? 0 : 1]}</h3>
            </div>
          ))}
        </div>
      </ContentSection>
      <ContentSection>
        <SectionHeading
          label={t("Ba trụ cột chương trình", "Three program pillars")}
          title={t(
            "Hiểu mình. Định hướng cuộc sống. Kết nối với xã hội.",
            "Understand yourself. Navigate life. Relate to society.",
          )}
        />
        <div className="resources-grid">
          {[
            [
              t("Hiểu bản thân", "Understanding Self"),
              t(
                "Nhận thức bản thân, cảm xúc, tư duy hợp lý và điều hòa cảm xúc, hành vi.",
                "Self-awareness, emotional skills, rational thinking and emotional & behavioural regulation.",
              ),
            ],
            [
              t("Định hướng cuộc sống", "Navigating Life"),
              t("Năng lực tư duy và quản trị cuộc sống.", "Cognitive skills and life management."),
            ],
            [
              t("Kết nối với người khác & xã hội", "Relating to Others & Society"),
              t(
                "Năng lực quan hệ, xã hội và công dân.",
                "Interpersonal and social & civic skills.",
              ),
            ],
          ].map(([title, copy]) => (
            <div className="resource" key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </ContentSection>
      <FinalInvitation />
    </>
  );
}
export function HumanDevelopmentPage() {
  const { t, language } = useLanguage();
  return (
    <>
      <PageIntro
        label="Human Development"
        title={t(
          "Phát triển từ sự thấu hiểu bên trong.",
          "Development through inner understanding.",
        )}
        description={t(
          "Chiều hướng vào: phát triển năng lực nền tảng để hiểu bản thân, tự chủ và phát triển toàn diện. Bản dịch tên miền dưới đây là bản làm việc.",
          "The inward dimension: develop foundational capacities for self-understanding, autonomy and integrated development. Domain terminology remains a working version.",
        )}
      />
      <ContentSection>
        <DraftNotice />
        <SectionHeading
          label={t(
            "4 cụm · 9 miền · 36 năng lực thành phần",
            "4 clusters · 9 domains · 36 sub-competencies",
          )}
          title={t("Cấu trúc Human Development.", "The Human Development structure.")}
        />
        <div className="two-columns">
          {clusters.map((c) => (
            <div className="cluster" key={c.en}>
              <h3>{c[language]}</h3>
              <ul>
                {c.domains.map((d) => (
                  <li key={d[1]}>{d[language === "vi" ? 0 : 1]}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="section-footnote">
          {t(
            "Bộ đặc tả đầy đủ cho 36 năng lực thành phần chưa hoàn thiện. Hiện mới có bản mẫu hoàn chỉnh cho 8.2 Emotional Literacy. Không tự gán năng lực thành phần vào 8 nhóm Life Skills khi crosswalk chưa hoàn tất.",
            "Full specifications for the 36 sub-competencies are not complete. Only the sample for 8.2 Emotional Literacy is fully specified. No mapping to the eight Life Skills groups is assigned while the crosswalk is unfinished.",
          )}
        </p>
      </ContentSection>
      <ContentSection>
        <div className="reading">
          <h2>{t("Nhận thức – Cảm xúc – Hành vi", "Cognition – Emotion – Behaviour")}</h2>
          <p>
            {t(
              "Mô hình khái niệm để tổ chức nội dung và quan sát phát triển. Đây không phải chuỗi nhân quả tuyến tính hay mô hình chẩn đoán tâm lý.",
              "A conceptual model for organizing content and observing development. It is not a linear causal chain or a psychological diagnostic model.",
            )}
          </p>
        </div>
      </ContentSection>
    </>
  );
}
export function LearningPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Cách học", "Learning")}
        title={t(
          "Giáo dục là kiến tạo những điều kiện cho sự phát triển.",
          "Education creates the conditions for development.",
        )}
        description={t(
          "Hiểu, thực hành, phản tư và vận dụng. Người học có quyền tự suy xét, lựa chọn và phát triển trong bối cảnh riêng của mình.",
          "Understanding, practice, reflection and application. Learners have the right to judge, choose and develop within their own contexts.",
        )}
      />
      <ContentSection>
        <div className="approach-layout">
          <SectionHeading
            label={t("Năm triết lý giáo dục", "Five educational philosophies")}
            title={t("Học sâu hơn. Sống chủ động hơn.", "Learn more deeply. Live more actively.")}
          />
          <Principles />
        </div>
      </ContentSection>
      <ContentSection>
        <div className="reading">
          <h2>{t("Nguyên tắc học tập", "Learning principles")}</h2>
          <p>
            {t(
              "Định hướng kết quả, tham khảo bằng chứng, học qua trải nghiệm, nhạy cảm với bối cảnh, phản tư, chuyển giao và cải tiến liên tục. Đánh giá tập trung vào bằng chứng vận dụng, không chấm điểm bản chất con người.",
              "Outcome-oriented, evidence-informed, experiential, context-sensitive, reflective, transfer-oriented and continuously improving. Assessment focuses on evidence of application, not scoring a person’s essence.",
            )}
          </p>
          <h2>{t("Vai trò người hướng dẫn", "The educator’s role")}</h2>
          <p>
            {t(
              "Tạo điều kiện để người học khám phá, thực hành và tự suy xét. Tôn trọng quyền riêng tư, khác biệt và ranh giới cá nhân; không yêu cầu chia sẻ trải nghiệm nhạy cảm.",
              "Create conditions for exploration, practice and independent reflection. Respect privacy, differences and personal boundaries; do not require disclosure of sensitive experiences.",
            )}
          </p>
          <Link to="/disclaimer" className="text-link">
            {t("Giới hạn dịch vụ giáo dục", "Educational boundaries")}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </ContentSection>
      <FinalInvitation />
    </>
  );
}
export function CoursesPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Khóa học", "Courses")}
        title={t(
          "Học để hiểu mình và phát triển năng lực.",
          "Learn to understand yourself and develop your capacities.",
        )}
        description={t(
          "Các chương trình sẽ được giới thiệu cùng mục tiêu, cách học và điều kiện tham gia rõ ràng khi được phê duyệt. Hiện chưa có khóa học mở đăng ký.",
          "Programs will be presented with clear objectives, learning approaches and participation requirements once approved. No course is currently open for enrollment.",
        )}
      />
      <ContentSection>
        <CourseFeature />
      </ContentSection>
    </>
  );
}
export function CoursePage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Ý tưởng khóa học nền tảng", "Proposed foundation course")}
        title={t("Hiểu bản thân", "Understanding Yourself")}
        description={t(
          "Ý tưởng khóa học nền tảng được đề xuất, hướng đến khám phá bản thân, những giá trị quan trọng và định hướng phát triển của mỗi người.",
          "A proposed foundation course exploring self-understanding, personal values and individual development direction.",
        )}
      />
      <ContentSection>
        <span className="status-label">
          {t("Đang phát triển · Chưa mở đăng ký", "In development · Not open for enrollment")}
        </span>
        <div className="reading mt-8">
          <h2>{t("Trạng thái chương trình", "Program status")}</h2>
          <p>
            {t(
              "Khóa học chưa được xác nhận mở bán. Kết quả học tập, nội dung từng buổi, người hướng dẫn, hình thức, thời lượng, lịch học, học phí và chính sách tham gia sẽ được công bố sau khi được phê duyệt.",
              "This course has not been confirmed for launch. Learning outcomes, session content, educator, format, duration, schedule, tuition and participation policies will be published after approval.",
            )}
          </p>
          <h2>{t("Câu hỏi thường gặp", "Frequently asked questions")}</h2>
          <div className="principles">
            <details className="principle">
              <summary>
                {t("Tôi có thể đăng ký ngay không?", "Can I enroll now?")}
                <ArrowUpRight size={14} />
              </summary>
              <p>
                {t(
                  "Chưa. Cổng đăng ký chỉ mở khi chương trình và các điều kiện tham gia được xác nhận.",
                  "Not yet. Enrollment will open only when the program and participation conditions are confirmed.",
                )}
              </p>
            </details>
            <details className="principle">
              <summary>
                {t("Đây có phải dịch vụ trị liệu không?", "Is this a therapy service?")}
                <ArrowUpRight size={14} />
              </summary>
              <p>
                {t(
                  "Không. Đây là định hướng giáo dục, không phải chẩn đoán hay trị liệu tâm lý.",
                  "No. This is an educational direction, not psychological diagnosis or therapy.",
                )}
              </p>
            </details>
          </div>
          <div className="mt-8">
            <Button variant="editorialOutline" asChild>
              <Link to="/courses">{t("Trở lại danh mục khóa học", "Back to courses")}</Link>
            </Button>
          </div>
        </div>
      </ContentSection>
    </>
  );
}
export function KnowledgePage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Tri thức & góc nhìn", "Knowledge & insights")}
        title={t(
          "Những ý tưởng để hiểu và phát triển.",
          "Ideas for understanding and development.",
        )}
        description={t(
          "Khám phá các nội dung nền tảng của tổ chức về phát triển con người, kỹ năng sống, triết lý và thực hành giáo dục.",
          "Explore the organization’s foundational perspectives on human development, life skills, philosophy and educational practice.",
        )}
      />
      <ContentSection>
        <Resources />
        <p className="section-footnote">
          {t(
            "Các nội dung trên là góc nhìn và định hướng giáo dục của tổ chức, không phải bài nghiên cứu đã được kiểm định. Thư viện bài viết sẽ được mở rộng khi có nội dung được rà soát và nguồn tham chiếu.",
            "These are organizational perspectives and educational directions, not validated research articles. The article library will grow as reviewed content and references become available.",
          )}
        </p>
      </ContentSection>
    </>
  );
}
export function CommunityPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Cộng đồng học tập", "Learning community")}
        title={t("Kết nối đi cùng sự tôn trọng.", "Connection with respect.")}
        description={t(
          "Định hướng xây dựng không gian học tập, trao đổi và phát triển cùng nhau, tôn trọng khác biệt và ranh giới cá nhân.",
          "A direction for learning, dialogue and shared development that respects differences and personal boundaries.",
        )}
      />
      <ContentSection>
        <div className="empty-content">
          <span className="status-label">{t("Đang phát triển", "In development")}</span>
          <h2 className="mt-5">
            {t("Chưa có sự kiện được công bố.", "No events have been announced.")}
          </h2>
          <p>
            {t(
              "Thông tin workshop, sự kiện và cách tham gia sẽ được cập nhật khi hoạt động được xác nhận. Chúng tôi không công bố câu chuyện người học hoặc hình ảnh cá nhân khi chưa có căn cứ và sự đồng ý.",
              "Workshop, event and participation information will be updated when activities are confirmed. Learner stories and personal photographs are not published without evidence and consent.",
            )}
          </p>
        </div>
        <Link to="/learning" className="text-link">
          {t("Khám phá cách tiếp cận giáo dục", "Explore our educational approach")}
          <ArrowUpRight size={14} />
        </Link>
      </ContentSection>
    </>
  );
}
export function ContactPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        label={t("Liên hệ", "Contact")}
        title={t("Một cuộc trò chuyện, một khởi đầu.", "A conversation. A beginning.")}
        description={t(
          "Tìm hiểu hệ thống giáo dục, cách học và trạng thái các chương trình của Life Skills & Human Development Education.",
          "Learn about the educational system, learning approach and program status at Life Skills & Human Development Education.",
        )}
      />
      <ContentSection>
        <div className="empty-content">
          <h2>{t("Kênh liên hệ đang được xác nhận.", "Contact details are being confirmed.")}</h2>
          <p>
            {t(
              "Địa chỉ liên hệ sẽ được công bố sau khi được xác minh. Website hiện chưa thu thập hoặc gửi thông tin cá nhân.",
              "Contact details will be published once verified. This website does not currently collect or submit personal information.",
            )}
          </p>
        </div>
        <div className="hero-actions">
          <Button variant="editorial" asChild>
            <Link to="/framework">
              {t("Tìm hiểu khung năng lực", "Explore the framework")}
              <ArrowUpRight size={14} />
            </Link>
          </Button>
          <Button variant="editorialOutline" asChild>
            <Link to="/courses">{t("Xem trạng thái khóa học", "View course status")}</Link>
          </Button>
        </div>
      </ContentSection>
    </>
  );
}
export function DisclaimerPage() {
  const { language, t } = useLanguage();
  const content = disclaimerContent[language];
  return (
    <>
      <PageIntro
        label={t("Giới hạn dịch vụ giáo dục", "Educational disclaimer")}
        title={content.title}
        description={content.subtitle}
      />
      <ContentSection>
        <div className="reading mx-auto">
          <p>{content.introduction}</p>
          {content.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items.length > 0 && (
                <ul className="list-disc pl-5 space-y-5 text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <strong className="text-foreground font-semibold">{item.title}: </strong>
                      {item.body}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="section-footnote">
            <time dateTime="2026-12">{content.updated}</time>
          </p>
          <p className="mt-6">
            {content.contactBefore}{" "}
            <Link to="/contact" className="text-primary underline underline-offset-4">
              {content.contactLabel}
            </Link>{" "}
            {content.contactAfter}
          </p>
        </div>
      </ContentSection>
      <section
        className="bg-secondary border-y border-border py-12 md:py-16"
        aria-labelledby="support-title"
      >
        <div className="container">
          <div className="reading mx-auto">
            <LifeBuoy className="text-accent mb-5" size={28} aria-hidden="true" />
            <h2 id="support-title">{content.supportTitle}</h2>
            <p>{content.supportIntroduction}</p>
            <ul className="divide-y divide-border">
              {supportContacts.map((contact) => (
                <li
                  key={contact.phone}
                  className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <span className="text-sm text-foreground">{contact[language]}</span>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-link text-primary shrink-0 self-start sm:self-center"
                    aria-label={`${t("Gọi", "Call")} ${contact.display}`}
                  >
                    <Phone size={14} aria-hidden="true" />
                    <span className="whitespace-nowrap">{contact.display}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-medium text-foreground">{content.supportClosing}</p>
          </div>
        </div>
      </section>
    </>
  );
}
