import React from 'react';
import { ArrowRight, Check, Crown, Download } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PasteGoLogo } from './PasteGoLogo';

interface PricingSectionProps {
  downloadUrl: string;
  onOpenDownloadGuide: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  downloadUrl,
  onOpenDownloadGuide,
}) => {
  return (
    <section className="pg-section" id="pricing">
      <div className="pg-container">
        <div className="pg-section-header-center">
          <div className="pg-eyebrow">免费与 Pro</div>
          <h2 className="pg-h2">日常功能全部免费，需要自动写待办再升级</h2>
          <p className="pg-lead">
            没有订阅费。Pro 只需 {siteConfig.proPrice} 买断一次，支持同时激活 {siteConfig.proDevices}，换电脑时可以在软件内自己解绑。
          </p>
        </div>

        <div className="pg-grid-2" style={{ maxWidth: 920, margin: '0 auto' }}>
          {/* Free Tier */}
          <div
            className="pg-glass-card-elevated"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <PasteGoLogo size={38} />
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>PasteGo Free</div>
                    <div style={{ fontSize: 12.5, color: 'var(--pg-text-muted)' }}>日常使用已经很完整</div>
                  </div>
                </div>
                <span className="pg-pill" style={{ fontSize: 11.5 }}>永久免费</span>
              </div>

              <div className="tabular-nums" style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 20 }}>
                <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.03em' }}>¥0</span>
                <span style={{ fontSize: 13, color: 'var(--pg-text-muted)' }}>不用注册 · 无限本地记录</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginBottom: 28 }}>
                {[
                  '无限剪贴板文字、图片历史与本地存储',
                  '系统截图目录监听收录与来源 App 筛选',
                  '本地 OCR 识字（简中 / 繁中 / 英文 / 日文）',
                  '独立 Apple 设备端离线翻译（⌃⌥T）',
                  '全局快捷键自定义、App 与目录隐私排除',
                  '在软件内预览 OCR 整理出的待办结构',
                ].map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13.5 }}>
                    <Check size={16} color="var(--pg-success)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span style={{ color: 'var(--pg-text-secondary)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={downloadUrl}
                className="pg-btn pg-btn-secondary pg-btn-lg"
                style={{ width: '100%' }}
              >
                <Download size={16} />
                <span>下载 PasteGo Free</span>
              </a>
              <button
                type="button"
                onClick={onOpenDownloadGuide}
                className="pg-btn pg-btn-ghost pg-btn-sm"
                style={{ width: '100%', color: 'var(--pg-text-muted)' }}
              >
                查看安装与权限说明
              </button>
            </div>
          </div>

          {/* Pro Tier */}
          <div
            className="pg-glass-card-elevated"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderColor: 'var(--pg-selection-border)',
              background:
                'linear-gradient(160deg, rgba(47, 111, 235, 0.14) 0%, rgba(24, 28, 37, 0.85) 55%)',
              boxShadow: '0 24px 60px -20px rgba(47, 111, 235, 0.35), inset 0 1px 0 rgba(255,255,255,0.16)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <PasteGoLogo size={38} withProCrown />
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>PasteGo Pro</div>
                    <div style={{ fontSize: 12.5, color: 'var(--pg-selection-meta)' }}>
                      把截图里的待办自动写进提醒事项
                    </div>
                  </div>
                </div>
                <span className="pg-pill pg-pill-pro" style={{ fontSize: 11.5 }}>
                  <Crown size={12} /> 一次买断
                </span>
              </div>

              <div className="tabular-nums" style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 20 }}>
                <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.03em' }}>
                  {siteConfig.proPrice}
                </span>
                <span style={{ fontSize: 13, color: 'var(--pg-selection-meta)' }}>
                  永久有效 · 无续费
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginBottom: 28 }}>
                {[
                  '包含 PasteGo Free 的全部功能',
                  'OCR 识别后自动提取时间与事项，直接写入 macOS「提醒事项」',
                  '时间清晰的自动添加，模糊时间会列出来等你确认或修改',
                  '支持指定默认提醒列表，也支持对自动写入一键撤销',
                  `单个激活码可同时激活 ${siteConfig.proDevices}`,
                  '换新 Mac 时，在「设置 → 订阅」点击解绑即可释放名额',
                ].map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13.5 }}>
                    <Check size={16} color="var(--pg-warning)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span style={{ color: 'var(--pg-text-primary)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={siteConfig.afdianUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pg-btn pg-btn-primary pg-btn-lg"
                style={{ width: '100%' }}
              >
                <span>前往爱发电购买激活码</span>
                <ArrowRight size={16} />
              </a>
              <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--pg-text-muted)' }}>
                付款后爱发电会私信发送激活码，在 App「设置 → 订阅」输入即可
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
