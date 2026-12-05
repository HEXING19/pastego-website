import React from 'react';
import { Download, ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PasteGoLogo } from './PasteGoLogo';

interface DownloadGuideModalProps {
  open: boolean;
  downloadUrl: string;
  version: string;
  fileSizeLabel: string;
  onClose: () => void;
}

export const DownloadGuideModal: React.FC<DownloadGuideModalProps> = ({
  open,
  downloadUrl,
  version,
  fileSizeLabel,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(5, 7, 11, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        className="pg-glass-window"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 480,
          padding: 24,
          background: 'var(--pg-surface-modal)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <PasteGoLogo size={42} />
            <div>
              <h3 id="download-modal-title" className="pg-h3" style={{ fontSize: 17 }}>
                安装与权限说明
              </h3>
              <div className="tabular-nums" style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>
                PasteGo v{version} ({fileSizeLabel}) · {siteConfig.minMacOS}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="pg-btn pg-btn-ghost pg-btn-sm"
            style={{ width: 30, padding: 0 }}
            onClick={onClose}
            aria-label="关闭弹窗"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
          {[
            {
              title: '1. 解压后拖进「应用程序」',
              desc: '安装包直接从 GitHub Releases (HEXING19/PasteGo-releases) 获取，支持软件内自动更新与 EdDSA 签名验证。',
            },
            {
              title: '2. 按需开启系统权限',
              desc: '用到框选 OCR / 截屏翻译时开启「屏幕录制」，需要回车直接粘贴时开启「辅助功能」，在「设置 → 通用」可随时查看状态。',
            },
            {
              title: '3. 离线翻译语言包',
              desc: '第一次用「独立翻译」切换新语种时，系统会自动在本地下载对应的 Apple 离线语言包。',
            },
          ].map((step) => (
            <div
              key={step.title}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--pg-surface)',
                border: '1px solid var(--pg-border-card)',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{step.title}</div>
              <div style={{ fontSize: 12.5, color: 'var(--pg-text-secondary)', lineHeight: 1.6 }}>
                {step.desc}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: 'var(--pg-success)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <ShieldCheck size={15} /> EdDSA 签名验证
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="pg-btn pg-btn-ghost pg-btn-md" onClick={onClose}>
              关闭
            </button>
            <a href={downloadUrl} className="pg-btn pg-btn-primary pg-btn-md">
              <Download size={15} />
              <span>下载 PasteGo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
