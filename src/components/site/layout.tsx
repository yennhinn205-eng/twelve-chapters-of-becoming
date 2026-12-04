import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand, navItems } from "@/lib/site-content";
import { useLanguage } from "./language";
export function BrandMark() {
  return (
    <Link to="/" className="wordmark" aria-label={brand}>
      <svg className="brand-icon" viewBox="0 0 34 40" fill="none" aria-hidden="true">
        <path
          d="M17 36V8M17 24C7 24 3 17 3 7c10 0 14 7 14 17ZM17 30c10 0 14-7 14-17-10 0-14 7-14 17Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="17" cy="4" r="2" fill="currentColor" />
      </svg>
      <span className="wordmark-name">
        Life Skills &amp;
        <br />
        Human Development
        <br />
        Education
      </span>
    </Link>
  );
}
function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-switch" aria-label="Language">
      <Button
        variant="ghost"
        className="lang-btn"
        aria-pressed={language === "vi"}
        onClick={() => setLanguage("vi")}
      >
        VI
      </Button>
      <span aria-hidden="true">/</span>
      <Button
        variant="ghost"
        className="lang-btn"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
      >
        EN
      </Button>
    </div>
  );
}
export function SiteLayout({ children }: { children: ReactNode }) {
  const { t, language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);
  const navigation = navItems.map((item) => (
    <Link
      key={item.to}
      to={item.to}
      className={`nav-link${pathname.startsWith(item.to) ? " active" : ""}`}
      onClick={() => setMenuOpen(false)}
    >
      {item[language]}
    </Link>
  ));
  const actions = (
    <div className="header-actions">
      <LanguageSwitch />
      <Button variant="editorial" className="header-button" asChild>
        <Link to="/framework" onClick={() => setMenuOpen(false)}>
          {t("Khám phá", "Explore")}
          <ArrowUpRight size={13} />
        </Link>
      </Button>
    </div>
  );
  return (
    <>
      <a href="#main" className="skip-link">
        {t("Đến nội dung chính", "Skip to content")}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label={t("Điều hướng chính", "Main navigation")}>
            {navigation}
          </nav>
          {actions}
          <Button
            variant="ghost"
            size="icon"
            className="mobile-trigger"
            aria-label={menuOpen ? t("Đóng menu", "Close menu") : t("Mở menu", "Open menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <div id="mobile-menu" className="mobile-menu">
            <nav aria-label={t("Điều hướng di động", "Mobile navigation")}>{navigation}</nav>
            {actions}
          </div>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <BrandMark />
              <p>
                {t(
                  "Hỗ trợ mỗi người hiểu bản thân, phát triển những năng lực thiết yếu và chủ động kiến tạo cuộc sống của mình.",
                  "Support people to understand themselves, develop essential capacities and take an active role in shaping their lives.",
                )}
              </p>
            </div>
            <div className="footer-col">
              <h3>{t("Khám phá", "Explore")}</h3>
              <Link to="/about">{t("Về chúng tôi", "About us")}</Link>
              <Link to="/philosophy">{t("Nền tảng triết lý", "Foundational philosophy")}</Link>
              <Link to="/framework">{t("Khung năng lực", "Our framework")}</Link>
              <Link to="/framework/life-skills">Life Skills</Link>
              <Link to="/framework/human-development">Human Development</Link>
            </div>
            <div className="footer-col">
              <h3>{t("Học tập", "Learning")}</h3>
              <Link to="/learning">{t("Phương pháp giáo dục", "Educational approach")}</Link>
              <Link to="/courses">{t("Khóa học", "Courses")}</Link>
              <Link to="/knowledge">{t("Tri thức & góc nhìn", "Knowledge & insights")}</Link>
            </div>
            <div className="footer-col">
              <h3>{t("Kết nối", "Connect")}</h3>
              <Link to="/contact">{t("Liên hệ", "Contact")}</Link>
              <Link to="/community">{t("Cộng đồng học tập", "Learning community")}</Link>
              <Link to="/disclaimer">
                {t("Giới hạn dịch vụ giáo dục", "Educational disclaimer")}
              </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 {brand}</span>
            <span>
              {t(
                "Hiểu bản thân. Phát triển tiềm năng.",
                "Understand Yourself. Develop Your Potential.",
              )}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
