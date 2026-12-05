import React, { useState } from 'react';
import {
  Check,
  FolderOpen,
  Keyboard,
  Languages,
  ListTodo,
  ScanText,
  Search,
} from 'lucide-react';

export const FeatureDeepDive: React.FC = () => {
  const [translateTriggerMode, setTranslateTriggerMode] = useState<'capture' | 'input'>('capture');

  return (
    <section className="pg-section" id="features">
      <div className="pg-container">
        <div className="pg-section-header">
          <div className="pg-eyebrow">主要功能</div>
          <h2 className="pg-h2">平时最常用的三件事，各按一个快捷键</h2>
          <p className="pg-lead">
            翻找历史记录、框选屏幕识字、划屏离线翻译各有独立窗口，按完即用，互不干扰。
          </p>
        </div>

        {/* Row 1: Clipboard History */}
        <div className="pg-feature-row">
          <div className="pg-feature-copy">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="pg-pill pg-pill-accent">剪贴板历史</span>
              <span className="pg-keycap">⌃⌥Space</span>
            </div>
            <h3 className="pg-h3" style={{ fontSize: 25, marginBottom: 14 }}>
              复制过的文字和截图，随时翻出来
            </h3>
            <p style={{ color: 'var(--pg-text-secondary)', fontSize: 15, lineHeight: 1.75 }}>
              平时复制的内容、还有保存在系统截图目录里的新截图，PasteGo 都会自动收进来。左边按关键词或来源 App 过滤，右边直接看原图、尺寸和复制时间。
            </p>
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '方向键选择、空格预览、回车直接贴回刚刚的窗口',
                '右键可以把截图直接在 Finder 中打开，或者收藏、置顶',
                '临时处理密码或敏感内容时，按 ⌃⌥P 暂停记录',
              ].map((pt) => (
                <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                  <Check size={16} color="var(--pg-success)" style={{ flexShrink: 0 }} />
                  <span style={{ color: 'var(--pg-text-primary)' }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pg-feature-visual">
            <div className="pg-glass-card-elevated" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600 }}>
                  <Keyboard size={16} color="var(--pg-accent)" />
                  <span>默认全局快捷键</span>
                </div>
                <span style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>可在设置里自行改键</span>
              </div>

              <div className="pg-setting-group">
                {[
                  { icon: Search, label: '打开 PasteGo 主弹窗', keycap: '⌃⌥Space', desc: '搜索文字历史与系统截图' },
                  { icon: ScanText, label: '本地 OCR 框选识别', keycap: '⌃⌥O', desc: '框选屏幕文字，自动复制并识别待办' },
                  { icon: Languages, label: '独立翻译', keycap: '⌃⌥T', desc: '划屏直接翻译，或打开输入窗口' },
                  { icon: FolderOpen, label: '暂停或恢复剪贴板记录', keycap: '⌃⌥P', desc: '临时不收录新复制的内容' },
                ].map((row, i) => {
                  const Icon = row.icon;
                  return (
                    <React.Fragment key={row.label}>
                      {i > 0 && <div className="pg-setting-divider" />}
                      <div className="pg-setting-row pg-setting-row-subtitle">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span className="pg-icon-badge">
                            <Icon size={14} />
                          </span>
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 500 }}>{row.label}</div>
                            <div style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>{row.desc}</div>
                          </div>
                        </div>
                        <span className="pg-keycap" style={{ fontSize: 12, padding: '4px 9px' }}>
                          {row.keycap}
                        </span>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Local OCR & Todo */}
        <div className="pg-feature-row reverse">
          <div className="pg-feature-copy">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="pg-pill pg-pill-accent">本地 OCR</span>
              <span className="pg-keycap">⌃⌥O</span>
            </div>
            <h3 className="pg-h3" style={{ fontSize: 25, marginBottom: 14 }}>
              识完自动复制、5 秒收起；有待办就顺手记下来
            </h3>
            <p style={{ color: 'var(--pg-text-secondary)', fontSize: 15, lineHeight: 1.75 }}>
              按下 <span className="pg-keycap">⌃⌥O</span> 框选屏幕上的一段字，支持简体中文、繁体中文、英文和日文。识别结果会自动放进剪贴板，浮窗 5 秒后自己关掉；点「编辑」、「查看原图」或「待办」时会自动停下来等你看完。
            </p>
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '免费版就能完成本地识字、展开原图对照、预览拆出来的待办列表',
                '升级 Pro 后，时间明确的待办会直接写入 macOS「提醒事项」，模糊的留给你确认',
                '你在本地修改过的识别纠错样本，会用本机 Keychain 密钥加密保存',
              ].map((pt) => (
                <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                  <Check size={16} color="var(--pg-success)" style={{ flexShrink: 0 }} />
                  <span style={{ color: 'var(--pg-text-primary)' }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pg-feature-visual">
            <div className="pg-glass-card-elevated" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
                <ListTodo size={16} color="var(--pg-warning)" />
                <span>Pro 待办自动写入与复核示例</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: 'var(--pg-success-bg)',
                    border: '1px solid var(--pg-success-border)',
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--pg-success)', marginBottom: 6 }}>
                    时间明确 · 已自动添加进「提醒事项」
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--pg-text-primary)', lineHeight: 1.7 }}>
                    <div>提交项目进度报告 · 12月4日 周五 15:00</div>
                    <div>与设计团队确认交付清单 · 12月4日 周五 10:00</div>
                  </div>
                </div>

                <div
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: 'var(--pg-surface)',
                    border: '1px solid var(--pg-selection-border)',
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--pg-accent)', marginBottom: 6 }}>
                    时间较模糊 · 弹窗等你确认
                  </div>
                  <div style={{ fontSize: 13, marginBottom: 8 }}>
                    “请在下周一之前发出评审邀请” → 建议添加到「工作」列表
                  </div>
                  <div style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--pg-text-muted)' }}>
                    <span>支持修改标题和日期 · 也支持一键撤销</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Standalone Translation */}
        <div className="pg-feature-row">
          <div className="pg-feature-copy">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="pg-pill pg-pill-accent">独立翻译</span>
              <span className="pg-keycap">⌃⌥T</span>
            </div>
            <h3 className="pg-h3" style={{ fontSize: 25, marginBottom: 14 }}>
              只查一句外语时，不用再绕道 OCR
            </h3>
            <p style={{ color: 'var(--pg-text-secondary)', fontSize: 15, lineHeight: 1.75 }}>
              新版把翻译单独拆了出来。按 <span className="pg-keycap">⌃⌥T</span> 直接框选屏幕或者敲一段文字就能翻，底层走的是 Apple 系统自带的设备端翻译引擎，不用填 API Key，断网也能翻。
            </p>
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '可以自己选按快捷键时是直接「划屏截屏翻译」还是「打开输入窗口」',
                '首次用到新语种时按需下载 Apple 离线语言包，之后都在本机完成',
                '支持打开后自动翻译、自动复制译文，窗口里不夹杂任何无关按钮',
              ].map((pt) => (
                <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                  <Check size={16} color="var(--pg-success)" style={{ flexShrink: 0 }} />
                  <span style={{ color: 'var(--pg-text-primary)' }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pg-feature-visual">
            <div className="pg-glass-card-elevated" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>设置 → 翻译</span>
                <div className="pg-hud-tabs" style={{ padding: 2 }}>
                  <button
                    type="button"
                    className={`pg-hud-tab ${translateTriggerMode === 'capture' ? 'active' : ''}`}
                    style={{ height: 24, fontSize: 11, padding: '0 8px' }}
                    onClick={() => setTranslateTriggerMode('capture')}
                  >
                    划屏截屏翻译
                  </button>
                  <button
                    type="button"
                    className={`pg-hud-tab ${translateTriggerMode === 'input' ? 'active' : ''}`}
                    style={{ height: 24, fontSize: 11, padding: '0 8px' }}
                    onClick={() => setTranslateTriggerMode('input')}
                  >
                    打开输入窗口
                  </button>
                </div>
              </div>

              <div className="pg-setting-group">
                <div className="pg-setting-row">
                  <span style={{ fontSize: 13.5 }}>快捷键默认动作</span>
                  <span className="pg-pill pg-pill-accent" style={{ fontSize: 11.5 }}>
                    {translateTriggerMode === 'capture' ? '划屏截屏翻译' : '打开输入窗口'}
                  </span>
                </div>
                <div className="pg-setting-divider" style={{ marginLeft: 16 }} />
                <div className="pg-setting-row">
                  <span style={{ fontSize: 13.5 }}>默认翻译方向</span>
                  <span style={{ fontSize: 12.5, color: 'var(--pg-text-secondary)' }}>
                    自动检测 → 简体中文
                  </span>
                </div>
                <div className="pg-setting-divider" style={{ marginLeft: 16 }} />
                <div className="pg-setting-row pg-setting-row-subtitle">
                  <div>
                    <div style={{ fontSize: 13.5 }}>Apple 本地设备端翻译</div>
                    <div style={{ fontSize: 12, color: 'var(--pg-text-muted)' }}>
                      所有内容仅在本机翻译；首次使用对应语种时按需下载语言包
                    </div>
                  </div>
                  <span className="pg-pill pg-pill-success" style={{ fontSize: 11 }}>
                    离线可用
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
