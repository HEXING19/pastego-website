import React, { useState } from 'react';
import {
  Camera,
  FolderLock,
  KeyRound,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

export const PrivacyAndCraft: React.FC = () => {
  const [excludeApp, setExcludeApp] = useState(true);
  const [excludeFolder, setExcludeFolder] = useState(true);
  const [autoClean, setAutoClean] = useState(false);

  return (
    <section className="pg-section" id="privacy">
      <div className="pg-container">
        <div className="pg-section-header-center">
          <div className="pg-eyebrow">本地存储与权限</div>
          <h2 className="pg-h2">不注册账号，也不把记录传到网上</h2>
          <p className="pg-lead">
            复制历史、截图资料库和 OCR 纠错记录都只待在你的 Mac 里。不想被记下来的软件或文件夹，可以在设置里直接跳过。
          </p>
        </div>

        <div className="pg-grid-2">
          {/* Left: Storage & Privacy Interactive Settings Preview */}
          <div className="pg-glass-card-elevated" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="pg-icon-badge">
                  <ShieldCheck size={15} />
                </span>
                <div>
                  <h3 className="pg-h3" style={{ fontSize: 17 }}>存储与隐私控制</h3>
                  <div style={{ fontSize: 12.5, color: 'var(--pg-text-muted)' }}>
                    你可以自己决定哪些软件和文件夹不记录
                  </div>
                </div>
              </div>
            </div>

            <div className="pg-setting-group">
              <div className="pg-setting-row pg-setting-row-subtitle">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="pg-icon-badge">
                    <Lock size={14} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>排除指定 App</div>
                    <div style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>
                      {excludeApp
                        ? '比如 1Password 前台运行时，自动忽略剪贴板和截图'
                        : '暂未排除 App · 可在设置中随时添加'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={excludeApp}
                  className="pg-switch"
                  onClick={() => setExcludeApp((v) => !v)}
                >
                  <span className="pg-switch-knob" />
                </button>
              </div>

              <div className="pg-setting-divider" />

              <div className="pg-setting-row pg-setting-row-subtitle">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="pg-icon-badge">
                    <FolderLock size={14} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>排除敏感目录</div>
                    <div style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>
                      {excludeFolder
                        ? '已忽略敏感文件夹内的新增截图'
                        : '暂未排除目录 · 可添加不希望被收录的路径'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={excludeFolder}
                  className="pg-switch"
                  onClick={() => setExcludeFolder((v) => !v)}
                >
                  <span className="pg-switch-knob" />
                </button>
              </div>

              <div className="pg-setting-divider" />

              <div className="pg-setting-row pg-setting-row-subtitle">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="pg-icon-badge">
                    <Trash2 size={14} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>超过上限时自动清理</div>
                    <div style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>
                      {autoClean
                        ? '仅移除最旧的、未收藏且未置顶的图片记录'
                        : '默认关闭 · 支持设置内容保留天数与回收站保留期'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoClean}
                  className="pg-switch"
                  onClick={() => setAutoClean((v) => !v)}
                >
                  <span className="pg-switch-knob" />
                </button>
              </div>

              <div className="pg-setting-divider" />

              <div className="pg-setting-row pg-setting-row-subtitle">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="pg-icon-badge">
                    <KeyRound size={14} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>本地 OCR 学习数据</div>
                    <div style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>
                      纠错样本用本机 Keychain 密钥加密保存，可随时清除
                    </div>
                  </div>
                </div>
                <span className="pg-pill" style={{ fontSize: 11 }}>Keychain 加密</span>
              </div>
            </div>
          </div>

          {/* Right: 3 System Permissions Explained Plainly */}
          <div className="pg-glass-card-elevated" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="pg-icon-badge">
                <Camera size={15} />
              </span>
              <div>
                <h3 className="pg-h3" style={{ fontSize: 17 }}>用到的三项 macOS 权限</h3>
                <div style={{ fontSize: 12.5, color: 'var(--pg-text-muted)' }}>
                  只申请真正用到的权限，可以在「设置 → 通用」随时查看状态
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, justifyContent: 'space-between' }}>
              {[
                {
                  name: '屏幕录制',
                  status: '识字与翻译时使用',
                  desc: '只在你按下 ⌃⌥O 或 ⌃⌥T 框选屏幕区域时读取选区画面，平时不会后台截屏或录屏。',
                },
                {
                  name: '辅助功能',
                  status: '回车粘贴时使用',
                  desc: '用来在历史列表按回车时，把选中的内容直接粘贴回你刚才使用的窗口，不用再手动按 ⌘V。',
                },
                {
                  name: '提醒事项',
                  status: '仅 Pro 写入待办时使用',
                  desc: '只在你确认或开启 Pro 自动添加待办时，才把识别到的日程写进系统的「提醒事项」。',
                },
              ].map((perm) => (
                <div
                  key={perm.name}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 12,
                    background: 'var(--pg-surface)',
                    border: '1px solid var(--pg-border-card)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{perm.name}</span>
                    <span className="pg-pill pg-pill-accent" style={{ padding: '2px 9px', fontSize: 11 }}>
                      {perm.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--pg-text-secondary)', lineHeight: 1.65 }}>
                    {perm.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
