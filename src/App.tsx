import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Download,
  Languages,
  ScanText,
  Search,
} from 'lucide-react';
import { siteConfig } from './config/siteConfig';
import { useLatestRelease } from './hooks/useLatestRelease';
import { PasteGoLogo } from './components/PasteGoLogo';
import { InteractiveShowcase, ShowcaseMode } from './components/InteractiveShowcase';
import { FeatureDeepDive } from './components/FeatureDeepDive';
import { PrivacyAndCraft } from './components/PrivacyAndCraft';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { DownloadGuideModal } from './components/DownloadGuideModal';

export const App: React.FC = () => {
  const [showcaseMode, setShowcaseMode] = useState<ShowcaseMode>('launcher');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const latestRelease = useLatestRelease();

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const handleModeSelect = (mode: ShowcaseMode) => {
    setShowcaseMode(mode);
  };

  return (
    <div id="top">
      {/* Sticky Navbar (Clean left brand, right Back-to-Top + Releases + Download) */}
      <header className="pg-nav">
        <div className="pg-container pg-nav-inner">
          <a href="#top" className="pg-nav-brand">
            <PasteGoLogo size={28} />
            <span>{siteConfig.appName}</span>
          </a>

          <nav className="pg-nav-links" aria-label="主导航">
            <a href="#showcase">界面演示</a>
            <a href="#features">主要功能</a>
            <a href="#privacy">隐私与权限</a>
            <a href="#pricing">免费与 Pro</a>
            <a href="#faq">常见问题</a>
          </nav>

          <div className="pg-nav-actions">
            <a href="#top" className="pg-btn pg-btn-ghost pg-btn-sm pg-hide-mobile">
              <ArrowUp size={13} />
              <span>返回顶部</span>
            </a>
            <a
              href={siteConfig.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pg-btn pg-btn-secondary pg-btn-sm pg-hide-mobile"
            >
              <span>Releases</span>
              <ArrowUpRight size={13} />
            </a>
            <a href={latestRelease.downloadUrl} className="pg-btn pg-btn-primary pg-btn-sm">
              <Download size={13} />
              <span>下载</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="pg-hero">
          <div className="pg-container">
            <div className="pg-hero-intro">
              <div className="pg-eyebrow" style={{ marginBottom: 14 }}>
                PasteGo for macOS · 本地运行
              </div>

              <h1 className="pg-h1">
                复制、识字、离线翻译，
                <br />
                一个快捷键随时叫出来。
              </h1>

              <p className="pg-lead" style={{ maxWidth: 540, marginLeft: 'auto', marginRight: 'auto' }}>
                把文字和截图留在本地，遇到屏幕文字直接框选识别或翻译。
                <br className="pg-hide-mobile" />
                不用注册账号，也不用连网。
              </p>

              <div className="pg-hero-cta-row">
                <a href={latestRelease.downloadUrl} className="pg-btn pg-btn-primary pg-btn-lg">
                  <Download size={16} />
                  <span>下载 PasteGo</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDownloadModalOpen(true)}
                  className="pg-btn pg-btn-secondary pg-btn-lg"
                >
                  <span>安装与权限说明</span>
                </button>
              </div>

              <div className="pg-hero-meta">
                适用于 {siteConfig.minMacOS}
              </div>
            </div>

            {/* Single Switcher Above Window (User Point 2) */}
            <div id="showcase">
              <div className="pg-mode-switcher" role="tablist" aria-label="切换演示界面">
                <button
                  type="button"
                  role="tab"
                  aria-selected={showcaseMode === 'launcher'}
                  onClick={() => handleModeSelect('launcher')}
                  className={`pg-mode-chip ${showcaseMode === 'launcher' ? 'active' : ''}`}
                >
                  <Search size={14} color="var(--pg-accent)" />
                  <span className="pg-keycap">⌃⌥Space</span>
                  <span>主弹窗找历史</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={showcaseMode === 'ocr'}
                  onClick={() => handleModeSelect('ocr')}
                  className={`pg-mode-chip ${showcaseMode === 'ocr' ? 'active' : ''}`}
                >
                  <ScanText size={14} color="var(--pg-accent)" />
                  <span className="pg-keycap">⌃⌥O</span>
                  <span>本地 OCR 识字转待办</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={showcaseMode === 'translate'}
                  onClick={() => handleModeSelect('translate')}
                  className={`pg-mode-chip ${showcaseMode === 'translate' ? 'active' : ''}`}
                >
                  <Languages size={14} color="var(--pg-accent)" />
                  <span className="pg-keycap">⌃⌥T</span>
                  <span>Apple 独立离线翻译</span>
                </button>
              </div>

              <InteractiveShowcase
                mode={showcaseMode}
                onNotify={(msg) => setToastMsg(msg)}
              />
            </div>
          </div>
        </section>

        {/* THREE CORE FEATURES */}
        <FeatureDeepDive />

        {/* PRIVACY & PERMISSIONS (Symmetrical 2-column, removed extra card per Point 5) */}
        <PrivacyAndCraft />

        {/* PRICING */}
        <PricingSection
          downloadUrl={latestRelease.downloadUrl}
          onOpenDownloadGuide={() => setDownloadModalOpen(true)}
        />

        {/* FAQ */}
        <FaqSection />

        {/* BOTTOM DOWNLOAD CTA BANNER */}
        <section className="pg-section-tight" id="download">
          <div className="pg-container">
            <div
              className="pg-glass-window"
              style={{
                padding: '40px 36px',
                background:
                  'radial-gradient(circle at 18% 20%, rgba(82, 139, 255, 0.2) 0%, transparent 45%), rgba(18, 20, 26, 0.85)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 28,
              }}
            >
              <div style={{ maxWidth: 540 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                  <PasteGoLogo size={52} />
                  <div>
                    <div className="tabular-nums" style={{ fontSize: 12.5, color: 'var(--pg-accent)', fontWeight: 600 }}>
                      PasteGo for macOS · v{latestRelease.version}
                    </div>
                    <h2 className="pg-h2" style={{ fontSize: 'clamp(22px, 3vw, 30px)' }}>
                      装在 Mac 上试试看
                    </h2>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--pg-text-secondary)', lineHeight: 1.7 }}>
                  平时需要找历史记录、快速识字或者翻译的时候，按一下快捷键就能用。
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 236 }}>
                <a href={latestRelease.downloadUrl} className="pg-btn pg-btn-primary pg-btn-lg">
                  <Download size={16} />
                  <span>下载 PasteGo</span>
                </a>
                <a
                  href={siteConfig.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-btn pg-btn-secondary pg-btn-md"
                >
                  <span>查看全部发布记录</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--pg-divider)', padding: '28px 0 40px' }}>
        <div
          className="pg-container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            fontSize: 13,
            color: 'var(--pg-text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <PasteGoLogo size={22} />
            <span style={{ color: 'var(--pg-text-primary)', fontWeight: 600 }}>PasteGo</span>
            <span>·</span>
            <span>by {siteConfig.authorName}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18 }}>
            <a href="#showcase">界面演示</a>
            <a href="#privacy">隐私与权限</a>
            <a href={siteConfig.releasesUrl} target="_blank" rel="noopener noreferrer">
              GitHub Releases
            </a>
            <a href={siteConfig.afdianUrl} target="_blank" rel="noopener noreferrer">
              爱发电购买 Pro
            </a>
          </div>

          <div className="tabular-nums">© 2026 PasteGo</div>
        </div>
      </footer>

      <DownloadGuideModal
        open={downloadModalOpen}
        downloadUrl={latestRelease.downloadUrl}
        version={latestRelease.version}
        fileSizeLabel={latestRelease.fileSizeLabel}
        onClose={() => setDownloadModalOpen(false)}
      />

      {toastMsg && (
        <div className="pg-toast" role="status" aria-live="polite">
          <Check size={15} color="var(--pg-success)" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};

export default App;
