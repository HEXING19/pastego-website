import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Eraser,
  FileText,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  List,
  ListTodo,
  MoreHorizontal,
  Pencil,
  Pin,
  RotateCcw,
  ScanText,
  Search,
  Settings,
  Star,
} from 'lucide-react';
import { PasteGoLogo } from './PasteGoLogo';

export type ShowcaseMode = 'launcher' | 'ocr' | 'translate';

interface InteractiveShowcaseProps {
  mode: ShowcaseMode;
  onNotify: (msg: string) => void;
}

interface ClipItem {
  id: string;
  type: 'image' | 'text';
  title: string;
  previewText: string;
  fullText?: string;
  sourceApp: string;
  timeLabel: string;
  copiedAt: string;
  sizeMeta?: string;
  pinned?: boolean;
  starred?: boolean;
}

const INITIAL_CLIPS: ClipItem[] = [
  {
    id: 'clip-1',
    type: 'image',
    title: '项目交付待办',
    previewText: '明天下午 3 点提交项目进度报告。周五上午 10 点与设计团队确认交付清单。',
    sourceApp: 'PasteGo',
    timeLabel: '刚刚',
    copiedAt: '2026/12/3 14:15',
    sizeMeta: '1050 × 420 · 42 KB',
    pinned: false,
    starred: false,
  },
  {
    id: 'clip-2',
    type: 'text',
    title: '项目交付清单',
    previewText: '整理设计稿，确认验收时间，并向团队发出评审...',
    fullText: '项目交付清单\n整理设计稿，确认验收时间，并向团队发出评审邀请。',
    sourceApp: '未知来源',
    timeLabel: '刚刚',
    copiedAt: '2026/12/3 14:15',
    pinned: false,
    starred: false,
  },
  {
    id: 'clip-3',
    type: 'text',
    title: 'swift build -c release --arch arm64',
    previewText: 'swift build -c release --arch arm64 && ./scripts/sign_eddsa.sh PasteGo.zip',
    fullText:
      'swift build -c release --arch arm64 && ./scripts/sign_eddsa.sh PasteGo.zip\n# 生成发布包与 EdDSA 签名',
    sourceApp: 'Terminal',
    timeLabel: '8 分钟前',
    copiedAt: '2026/12/3 14:07',
    pinned: false,
    starred: true,
  },
];

const DEFAULT_OCR_TEXT =
  '项目交付待办\n明天下午 3 点提交项目进度报告。\n周五上午 10 点与设计团队确认交付清单。\n请在下周一之前发出评审邀请。';

const DEFAULT_TR_SOURCE =
  'Ship the standalone Translate window with its own global shortcut so users can translate any screen region or pasted text without invoking OCR.';
const DEFAULT_TR_TARGET =
  '推出带独立全局快捷键的独立翻译窗口，让用户无需触发 OCR 即可直接翻译任意屏幕区域或粘贴的文本。';

const TrafficLights: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }} aria-hidden="true">
    <span style={{ width: 12, height: 12, borderRadius: 9999, background: 'rgb(255, 95, 87)' }} />
    <span style={{ width: 12, height: 12, borderRadius: 9999, background: 'rgb(254, 188, 46)' }} />
    <span style={{ width: 12, height: 12, borderRadius: 9999, background: 'rgb(40, 200, 64)' }} />
  </div>
);

export const InteractiveShowcase: React.FC<InteractiveShowcaseProps> = ({ mode, onNotify }) => {
  // Launcher state
  const [clips, setClips] = useState<ClipItem[]>(INITIAL_CLIPS);
  const [filter, setFilter] = useState<'all' | 'text' | 'image'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('clip-1');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [quickZoom, setQuickZoom] = useState(false);

  // OCR state
  const [ocrText, setOcrText] = useState(DEFAULT_OCR_TEXT);
  const [ocrEditing, setOcrEditing] = useState(false);
  const [ocrShowImage, setOcrShowImage] = useState(false);
  const [ocrShowTodos, setOcrShowTodos] = useState(false);
  const [ocrKeepOpen, setOcrKeepOpen] = useState(false);
  const [ocrSeconds, setOcrSeconds] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('项目交付待办');
  const [addedExtras, setAddedExtras] = useState<string[]>([]);

  // Translate state
  const [trSource, setTrSource] = useState(DEFAULT_TR_SOURCE);
  const [trSwapped, setTrSwapped] = useState(false);
  const [trShowImage, setTrShowImage] = useState(false);
  const [trSettingsOpen, setTrSettingsOpen] = useState(false);
  const [trAutoTranslate, setTrAutoTranslate] = useState(true);
  const [trAutoCopy, setTrAutoCopy] = useState(false);

  const filteredClips = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clips.filter((item) => {
      if (filter !== 'all' && item.type !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.previewText.toLowerCase().includes(q) ||
        item.sourceApp.toLowerCase().includes(q)
      );
    });
  }, [clips, filter, query]);

  const activeClip = useMemo(
    () => filteredClips.find((c) => c.id === selectedId) || filteredClips[0] || null,
    [filteredClips, selectedId],
  );

  const ocrPaused = ocrEditing || ocrShowImage || ocrShowTodos || ocrKeepOpen;

  useEffect(() => {
    if (mode !== 'ocr' || ocrPaused || ocrSeconds <= 0) return;
    const t = window.setInterval(() => {
      setOcrSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [mode, ocrPaused, ocrSeconds]);

  const resetOcrCountdown = () => {
    setOcrEditing(false);
    setOcrShowImage(false);
    setOcrShowTodos(false);
    setOcrKeepOpen(false);
    setOcrSeconds(5);
  };

  const toggleStar = (id: string) => {
    setClips((prev) => prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)));
    setMenuOpenId(null);
    onNotify('已更新收藏状态');
  };

  const togglePin = (id: string) => {
    setClips((prev) => prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)));
    setMenuOpenId(null);
    onNotify('已更新置顶状态');
  };

  const stageMaxWidth =
    mode === 'launcher' || (mode === 'ocr' && ocrShowTodos)
      ? 980
      : mode === 'translate'
      ? 900
      : 780;

  const translatedPreview = useMemo(() => {
    if (!trSource.trim()) return '输入或粘贴需要翻译的内容…';
    if (trSource.trim() === DEFAULT_TR_SOURCE && !trSwapped) return DEFAULT_TR_TARGET;
    if (trSource.trim() === DEFAULT_TR_TARGET && trSwapped) return DEFAULT_TR_SOURCE;
    return trSwapped
      ? `[Apple On-Device Translation] ${trSource}`
      : `[Apple 本地设备端译文] ${trSource}`;
  }, [trSource, trSwapped]);

  return (
    <div className="pg-stage" style={{ maxWidth: stageMaxWidth }}>
      <div className="pg-stage-glow-left" />
      <div className="pg-stage-glow-right" />

      {/* MODE 1: MAIN LAUNCHER (matches pastego.ai.studio Tab 1) */}
      {mode === 'launcher' && (
        <div className="pg-glass-window">
          {/* 58px Top Search Header */}
          <div
            style={{
              height: 58,
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              background: 'rgba(24, 27, 36, 0.64)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.075)',
            }}
          >
            <div style={{ display: 'flex', minWidth: 0, flex: 1, alignItems: 'center', gap: 12 }}>
              <PasteGoLogo size={28} />
              <Search size={18} color="#727B8E" style={{ flexShrink: 0 }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索剪贴板文字、来源 App..."
                aria-label="搜索剪贴板文字、来源 App"
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: 'transparent',
                  border: 0,
                  outline: 'none',
                  color: '#F1F3F8',
                  caretColor: '#5B98FF',
                  fontSize: 15,
                  fontWeight: 500,
                  fontFamily: 'inherit',
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="pg-btn pg-btn-ghost pg-btn-sm"
                  style={{ height: 24, padding: '0 8px', fontSize: 11.5 }}
                >
                  清除
                </button>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
              <button
                type="button"
                title="置顶窗口"
                aria-label="置顶窗口"
                onClick={() => onNotify('已切换窗口置顶')}
                className="pg-btn pg-btn-ghost"
                style={{ width: 32, height: 32, padding: 0, borderRadius: 8, color: '#A8B0C2' }}
              >
                <Pin size={17} />
              </button>
              <button
                type="button"
                title="打开设置"
                aria-label="打开设置"
                onClick={() => onNotify('设置中心包含：通用、存储与隐私、OCR、翻译、订阅')}
                className="pg-btn pg-btn-ghost"
                style={{ width: 32, height: 32, padding: 0, borderRadius: 8, color: '#A8B0C2' }}
              >
                <Settings size={17} />
              </button>
            </div>
          </div>

          {/* 51.5% / 48.5% Split Body */}
          <div
            className="pg-hud-split"
            style={{
              display: 'grid',
              gridTemplateColumns: '51.5% 48.5%',
            }}
          >
            {/* Left List */}
            <div
              style={{
                minWidth: 0,
                minHeight: 440,
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1px solid rgba(255, 255, 255, 0.075)',
              }}
            >
              {/* Filter Pills */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 14px 10px' }}>
                {[
                  { key: 'all', label: '全部', count: clips.length, Icon: LayoutGrid },
                  {
                    key: 'text',
                    label: '文本',
                    count: clips.filter((c) => c.type === 'text').length,
                    Icon: FileText,
                  },
                  {
                    key: 'image',
                    label: '图片',
                    count: clips.filter((c) => c.type === 'image').length,
                    Icon: ImageIcon,
                  },
                ].map((pill) => {
                  const active = filter === pill.key;
                  const Icon = pill.Icon;
                  return (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => setFilter(pill.key as 'all' | 'text' | 'image')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 12px',
                        borderRadius: 9999,
                        fontSize: 13,
                        fontWeight: 500,
                        background: active ? '#2F6FEB' : 'rgba(255, 255, 255, 0.043)',
                        color: active ? '#FFFFFF' : '#A8B0C2',
                        border: active
                          ? '1px solid rgba(255, 255, 255, 0.14)'
                          : '1px solid rgba(255, 255, 255, 0.094)',
                      }}
                    >
                      <Icon size={14} />
                      <span>{pill.label}</span>
                      <span
                        className="mono tabular-nums"
                        style={{
                          marginLeft: 2,
                          padding: '2px 6px',
                          borderRadius: 9999,
                          fontSize: 11,
                          lineHeight: 1,
                          background: active
                            ? 'rgba(255, 255, 255, 0.2)'
                            : 'rgba(255, 255, 255, 0.07)',
                        }}
                      >
                        {pill.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* List */}
              <div
                style={{
                  flex: 1,
                  padding: '4px 12px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {filteredClips.length === 0 ? (
                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#727B8E',
                      fontSize: 13,
                    }}
                  >
                    <div style={{ color: '#A8B0C2', fontWeight: 600, marginBottom: 4 }}>
                      没有匹配的内容
                    </div>
                    尝试减少关键词或更改筛选条件
                  </div>
                ) : (
                  filteredClips.map((item, itemIdx) => {
                    const isSelected = activeClip?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedId(item.id);
                          setMenuOpenId(null);
                        }}
                        style={{
                          position: 'relative',
                          borderRadius: 12,
                          padding: 10,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 12,
                          cursor: 'pointer',
                          background: isSelected ? 'rgba(69, 133, 255, 0.15)' : 'transparent',
                          border: isSelected
                            ? '1px solid rgba(91, 152, 255, 0.46)'
                            : '1px solid transparent',
                        }}
                      >
                        {/* 36x36 Leading Icon Tile */}
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background:
                              item.sourceApp === 'PasteGo'
                                ? 'rgba(91, 152, 255, 0.16)'
                                : 'rgba(255, 255, 255, 0.055)',
                            border:
                              item.sourceApp === 'PasteGo'
                                ? '1px solid rgba(91, 152, 255, 0.34)'
                                : '1px solid rgba(255, 255, 255, 0.094)',
                          }}
                        >
                          {item.sourceApp === 'PasteGo' ? (
                            <PasteGoLogo size={22} />
                          ) : item.sourceApp === '未知来源' ? (
                            <span
                              style={{
                                width: 16,
                                height: 16,
                                borderRadius: 4,
                                border: '1.5px dashed #727B8E',
                              }}
                            />
                          ) : (
                            <FileText size={16} color="#A8B0C2" />
                          )}
                        </div>

                        {/* Item Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          {item.type === 'image' ? (
                            <div
                              style={{
                                borderRadius: 9,
                                padding: 2,
                                background: 'rgba(11, 13, 18, 0.76)',
                                border: '1px solid rgba(255, 255, 255, 0.094)',
                              }}
                            >
                              <div
                                style={{
                                  borderRadius: 7,
                                  background: '#FAFBFD',
                                  padding: '10px 14px',
                                  color: '#181C24',
                                }}
                              >
                                <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                                  项目交付待办
                                </div>
                                <div style={{ fontSize: 10, color: '#4B5565', lineHeight: 1.55 }}>
                                  <div>明天下午 3 点提交项目进度报告。</div>
                                  <div>周五上午 10 点与设计团队确认交付清单。</div>
                                  <div>请在下周一之前发出评审邀请。</div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div
                                style={{
                                  fontSize: 13.5,
                                  fontWeight: 600,
                                  color: '#F1F3F8',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {item.title}
                              </div>
                              <div
                                style={{
                                  marginTop: 2,
                                  fontSize: 12.5,
                                  color: '#A8B0C2',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {item.previewText}
                              </div>
                            </>
                          )}

                          {/* Meta Footer Row */}
                          <div
                            style={{
                              marginTop: 8,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              fontSize: 12,
                              color: isSelected ? '#B8CEF5' : '#727B8E',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                              <span>{item.sourceApp}</span>
                              <span>·</span>
                              <span>{item.timeLabel}</span>
                              <span>·</span>
                              {item.type === 'image' ? (
                                <ImageIcon size={12} style={{ opacity: 0.85 }} />
                              ) : (
                                <span className="mono" style={{ fontSize: 11, fontWeight: 600 }}>
                                  T
                                </span>
                              )}
                              {item.pinned && <Pin size={11} color="#5B98FF" />}
                              {item.starred && <Star size={11} color="#FBBF24" fill="#FBBF24" />}
                            </div>

                            <button
                              type="button"
                              aria-label="更多操作（右键菜单）"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(item.id);
                                setMenuOpenId(menuOpenId === item.id ? null : item.id);
                              }}
                              className="pg-btn pg-btn-ghost"
                              style={{ width: 26, height: 22, padding: 0, borderRadius: 6 }}
                            >
                              <MoreHorizontal size={15} />
                            </button>
                          </div>
                        </div>

                        {/* Context Menu Popover */}
                        {menuOpenId === item.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              position: 'absolute',
                              right: 12,
                              ...(itemIdx === 0
                                ? { top: 'calc(100% - 6px)' }
                                : { bottom: 34 }),
                              zIndex: 25,
                              width: 196,
                              padding: 6,
                              borderRadius: 12,
                              background: 'rgba(20, 24, 34, 0.97)',
                              backdropFilter: 'blur(28px)',
                              border: '1px solid rgba(255, 255, 255, 0.14)',
                              boxShadow: '0 22px 48px rgba(0, 0, 0, 0.82)',
                            }}
                          >
                            {[
                              {
                                label: item.type === 'image' ? '复制图片' : '复制文本',
                                shortcut: '⌘C',
                                action: () => {
                                  setMenuOpenId(null);
                                  onNotify(`已复制「${item.title}」`);
                                },
                              },
                              {
                                label: '复制并粘贴',
                                shortcut: '↵',
                                action: () => {
                                  setMenuOpenId(null);
                                  onNotify(`已复制并粘贴「${item.title}」`);
                                },
                              },
                              {
                                label: '预览',
                                shortcut: 'Space',
                                action: () => {
                                  setMenuOpenId(null);
                                  setQuickZoom((v) => !v);
                                },
                              },
                              {
                                label: '在 Finder 中显示',
                                shortcut: '',
                                action: () => {
                                  setMenuOpenId(null);
                                  onNotify('已在 Finder 中定位文件');
                                },
                              },
                              {
                                label: item.starred ? '取消收藏' : '收藏',
                                shortcut: '',
                                action: () => toggleStar(item.id),
                              },
                              {
                                label: item.pinned ? '取消置顶' : '置顶',
                                shortcut: '',
                                action: () => togglePin(item.id),
                              },
                              {
                                label: '移到回收站',
                                shortcut: '⌫',
                                danger: true,
                                action: () => {
                                  setMenuOpenId(null);
                                  onNotify('回收站保留 30 天，可随时恢复');
                                },
                              },
                            ].map((m) => (
                              <button
                                key={m.label}
                                type="button"
                                onClick={m.action}
                                style={{
                                  width: '100%',
                                  padding: '6px 10px',
                                  borderRadius: 7,
                                  border: 0,
                                  background: 'transparent',
                                  color: m.danger ? '#F87171' : '#F1F3F8',
                                  fontSize: 12,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  textAlign: 'left',
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = 'transparent';
                                }}
                              >
                                <span>{m.label}</span>
                                {m.shortcut && <span className="pg-keycap">{m.shortcut}</span>}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Pane */}
            <div
              style={{
                minWidth: 0,
                minHeight: 440,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
                padding: 16,
              }}
            >
              {activeClip ? (
                <>
                  {/* Preview Matte Well */}
                  <div
                    onClick={() => setQuickZoom((v) => !v)}
                    style={{
                      flex: 1,
                      minHeight: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 12,
                      padding: 20,
                      background: 'rgba(10, 12, 18, 0.5)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: 'inset 0 1px 4px rgba(0, 0, 0, 0.32)',
                      cursor: 'zoom-in',
                    }}
                  >
                    {activeClip.type === 'image' ? (
                      <div
                        style={{
                          width: '100%',
                          maxWidth: 376,
                          borderRadius: 9,
                          background: '#FAFBFD',
                          padding: '16px 20px',
                          color: '#181C24',
                          boxShadow: '0 14px 32px -8px rgba(0, 0, 0, 0.55)',
                          transform: quickZoom ? 'scale(1.04)' : 'scale(1)',
                          transition: 'transform 160ms ease',
                        }}
                      >
                        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
                          项目交付待办
                        </div>
                        <div style={{ fontSize: 12, lineHeight: 1.65, color: '#4B5565' }}>
                          <div>明天下午 3 点提交项目进度报告。</div>
                          <div>周五上午 10 点与设计团队确认交付清单。</div>
                          <div>请在下周一之前发出评审邀请。</div>
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          overflowY: 'auto',
                          fontSize: 13.5,
                          lineHeight: 1.75,
                          color: '#F1F3F8',
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {activeClip.fullText || activeClip.previewText}
                      </div>
                    )}
                  </div>

                  {/* 4-Row Metadata Table */}
                  <div
                    style={{
                      flexShrink: 0,
                      borderRadius: 12,
                      padding: '4px 0',
                      background: 'rgba(255, 255, 255, 0.035)',
                      border: '1px solid rgba(255, 255, 255, 0.094)',
                      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    {[
                      {
                        label: '类型',
                        value: activeClip.type === 'image' ? 'PNG 图片' : '纯文本',
                      },
                      ...(activeClip.sizeMeta
                        ? [{ label: '尺寸与大小', value: activeClip.sizeMeta, mono: true }]
                        : [
                            {
                              label: '字符长度',
                              value: `${(activeClip.fullText || activeClip.previewText).length} 个字符`,
                              mono: true,
                            },
                          ]),
                      {
                        label: '来源 App',
                        value: activeClip.sourceApp,
                        withLogo: activeClip.sourceApp === 'PasteGo',
                      },
                      { label: '复制时间', value: activeClip.copiedAt, mono: true },
                    ].map((row, idx) => (
                      <React.Fragment key={row.label}>
                        {idx > 0 && (
                          <div
                            style={{
                              margin: '0 16px',
                              height: 1,
                              background: 'rgba(255, 255, 255, 0.06)',
                            }}
                          />
                        )}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px 16px',
                            fontSize: 12.5,
                          }}
                        >
                          <span style={{ color: 'rgb(138, 147, 166)' }}>{row.label}</span>
                          <span
                            className={row.mono ? 'mono tabular-nums' : ''}
                            style={{
                              color: '#F1F3F8',
                              fontSize: row.mono ? 12 : 12.5,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            {row.withLogo && <PasteGoLogo size={16} />}
                            {row.value}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </>
              ) : (
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#727B8E',
                    fontSize: 13,
                  }}
                >
                  选择一条记录查看详情
                </div>
              )}
            </div>
          </div>

          {/* 42px Footer Bar */}
          <div
            style={{
              padding: '10px 16px',
              background: 'rgba(14, 16, 21, 0.72)',
              borderTop: '1px solid rgba(255, 255, 255, 0.075)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <span className="tabular-nums" style={{ fontSize: 12, fontWeight: 500, color: '#727B8E' }}>
              {filteredClips.length} 个结果
            </span>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, fontSize: 12, color: '#A8B0C2' }}>
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                style={{ height: 22, padding: 0, fontSize: 12, gap: 5 }}
                onClick={() => {
                  if (!filteredClips.length) return;
                  const i = filteredClips.findIndex((c) => c.id === activeClip?.id);
                  setSelectedId(filteredClips[(i + 1) % filteredClips.length].id);
                }}
              >
                <kbd className="pg-keycap">↑↓</kbd> 选择
              </button>
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                style={{ height: 22, padding: 0, fontSize: 12, gap: 5 }}
                onClick={() => setQuickZoom((v) => !v)}
              >
                <kbd className="pg-keycap">Space</kbd> 预览
              </button>
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                style={{ height: 22, padding: 0, fontSize: 12, gap: 5 }}
                onClick={() => activeClip && onNotify(`已粘贴「${activeClip.title}」`)}
              >
                <kbd className="pg-keycap">↵</kbd> 粘贴
              </button>
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                style={{ height: 22, padding: 0, fontSize: 12, gap: 5 }}
                onClick={() => activeClip && onNotify(`已复制「${activeClip.title}」`)}
              >
                <kbd className="pg-keycap">⌘C</kbd> 复制
              </button>
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                style={{ height: 22, padding: 0, fontSize: 12, gap: 5 }}
                onClick={() => {
                  setQuery('');
                  setMenuOpenId(null);
                }}
              >
                <kbd className="pg-keycap">esc</kbd> 关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: LOCAL OCR (matches pastego.ai.studio Tab 3 Step 2 & Step 4) */}
      {mode === 'ocr' && (
        <div className="pg-glass-window">
          {/* Header */}
          <div
            style={{
              height: ocrShowTodos ? 50 : 46,
              padding: '0 16px',
              background: 'rgba(24, 27, 36, 0.64)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.075)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <TrafficLights />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ScanText size={16} color="#5B98FF" />
                <span style={{ fontSize: 13.5, fontWeight: 600, color: '#F1F3F8' }}>文字识别</span>
                <span className="mono" style={{ fontSize: 11.5, color: '#727B8E' }}>
                  ⌃⌥O
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOcrShowTodos((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 10px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 500,
                border: ocrShowTodos ? '1px solid rgba(91, 152, 255, 0.46)' : '1px solid transparent',
                background: ocrShowTodos ? 'rgba(69, 133, 255, 0.15)' : 'transparent',
                color: '#5B98FF',
              }}
            >
              <ListTodo size={14} />
              <span>待办 · 4</span>
            </button>
          </div>

          {!ocrShowTodos ? (
            /* Step 2: Compact 780px OCR Result + 5s Auto-Close + Inline Image Tray */
            <div>
              <div style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ScanText size={15} color="#5B98FF" />
                    <span style={{ fontSize: 12.5, fontWeight: 500, color: '#F1F3F8' }}>识别结果</span>
                    <span className="mono tabular-nums" style={{ fontSize: 12, color: '#727B8E' }}>
                      {ocrText.length} 个字符
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOcrShowImage((v) => !v)}
                    style={{
                      height: 30,
                      padding: '0 10px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 500,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      background: ocrShowImage
                        ? 'rgba(69, 133, 255, 0.15)'
                        : 'rgba(255, 255, 255, 0.043)',
                      color: ocrShowImage ? '#5B98FF' : '#A8B0C2',
                      border: ocrShowImage
                        ? '1px solid rgba(91, 152, 255, 0.46)'
                        : '1px solid rgba(255, 255, 255, 0.094)',
                    }}
                  >
                    <ImageIcon size={13} />
                    <span>{ocrShowImage ? '收起原图' : '查看原图'}</span>
                  </button>
                </div>

                {ocrEditing ? (
                  <textarea
                    value={ocrText}
                    onChange={(e) => setOcrText(e.target.value)}
                    aria-label="编辑 OCR 识别文本"
                    rows={4}
                    style={{
                      marginTop: 16,
                      width: '100%',
                      borderRadius: 10,
                      padding: 14,
                      background: 'rgba(10, 12, 18, 0.52)',
                      border: '1px solid rgba(91, 152, 255, 0.46)',
                      color: '#F1F3F8',
                      fontSize: 14.5,
                      lineHeight: 1.75,
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      outline: 'none',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      marginTop: 16,
                      borderRadius: 10,
                      padding: 14,
                      background: 'rgba(255, 255, 255, 0.043)',
                      border: '1px solid rgba(255, 255, 255, 0.094)',
                      color: '#F1F3F8',
                      fontSize: 14.5,
                      lineHeight: 1.75,
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {ocrText}
                  </div>
                )}

                {/* Footer Row */}
                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 16,
                    borderTop: '1px solid rgba(255, 255, 255, 0.075)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, flexWrap: 'wrap' }}>
                    <CheckCircle2 size={16} color="#34D399" />
                    <span style={{ color: '#34D399' }}>已自动复制识别文本</span>
                    <span style={{ color: '#727B8E' }}>·</span>
                    {ocrPaused ? (
                      <>
                        <span style={{ color: '#727B8E' }}>已暂停自动关闭</span>
                        <button
                          type="button"
                          onClick={resetOcrCountdown}
                          style={{
                            border: 0,
                            background: 'transparent',
                            color: '#5B98FF',
                            fontSize: 12,
                            padding: 0,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <RotateCcw size={12} /> 重播 5s
                        </button>
                      </>
                    ) : (
                      <>
                        <Clock size={14} color="#A8B0C2" />
                        <span className="mono tabular-nums" style={{ fontSize: 12, color: '#A8B0C2' }}>
                          {ocrSeconds > 0 ? `${ocrSeconds}s 后自动关闭` : '倒计时已结束'}
                        </span>
                        {ocrSeconds > 0 ? (
                          <button
                            type="button"
                            onClick={() => setOcrKeepOpen(true)}
                            style={{
                              border: 0,
                              background: 'transparent',
                              color: '#5B98FF',
                              fontSize: 12,
                              padding: 0,
                            }}
                          >
                            保持打开
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={resetOcrCountdown}
                            style={{
                              border: 0,
                              background: 'transparent',
                              color: '#5B98FF',
                              fontSize: 12,
                              padding: 0,
                            }}
                          >
                            重播 5s
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      type="button"
                      className="pg-btn pg-btn-secondary pg-btn-sm"
                      style={{ height: 32, padding: '0 14px', fontSize: 13 }}
                      onClick={() => setOcrEditing((v) => !v)}
                    >
                      {ocrEditing ? '完成' : '编辑'}
                    </button>
                    <button
                      type="button"
                      className="pg-btn pg-btn-primary pg-btn-sm"
                      style={{ height: 32, padding: '0 14px', fontSize: 13 }}
                      onClick={() => onNotify('已再次复制识别文本')}
                    >
                      <Copy size={13} />
                      <span>再次复制</span>
                    </button>
                  </div>
                </div>

                {/* Inline Original Image Matte Tray */}
                {ocrShowImage && (
                  <div
                    style={{
                      marginTop: 16,
                      borderRadius: 12,
                      padding: 12,
                      background: 'rgba(11, 13, 18, 0.76)',
                      border: '1px solid rgba(255, 255, 255, 0.094)',
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 9,
                        background: '#FAFBFD',
                        padding: '16px 20px',
                        color: '#181C24',
                      }}
                    >
                      <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>项目交付待办</div>
                      <div style={{ fontSize: 12.5, lineHeight: 1.7, color: '#4B5565' }}>
                        <div>明天下午 3 点提交项目进度报告。</div>
                        <div>周五上午 10 点与设计团队确认交付清单。</div>
                        <div>请在下周一之前发出评审邀请。</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 2px Countdown Bar */}
              <div style={{ height: 2, width: '100%', background: 'rgba(255, 255, 255, 0.05)' }}>
                <div
                  style={{
                    height: '100%',
                    width: '100%',
                    background: '#5B98FF',
                    transformOrigin: 'left',
                    transform: `scaleX(${ocrSeconds / 5})`,
                    transition: 'transform 150ms linear',
                  }}
                />
              </div>
            </div>
          ) : (
            /* Step 4: Expanded 40% / 60% Todo Review (Pro) */
            <div
              className="pg-hud-split"
              style={{
                display: 'grid',
                gridTemplateColumns: '40% 60%',
              }}
            >
              {/* Left 40% */}
              <div
                style={{
                  minWidth: 0,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16,
                  borderRight: '1px solid rgba(255, 255, 255, 0.075)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 500, color: '#F1F3F8' }}>识别原文</span>
                      <span className="mono tabular-nums" style={{ fontSize: 12, color: '#727B8E' }}>
                        {ocrText.length} 个字符
                      </span>
                    </div>
                    <button
                      type="button"
                      title="查看原图"
                      onClick={() => setOcrShowImage((v) => !v)}
                      className="pg-btn pg-btn-secondary pg-btn-sm"
                      style={{ width: 30, padding: 0 }}
                    >
                      <ImageIcon size={13} />
                    </button>
                  </div>

                  <div style={{ fontSize: 14, lineHeight: 1.75, color: '#F1F3F8', whiteSpace: 'pre-wrap' }}>
                    {ocrText}
                  </div>

                  {ocrShowImage && (
                    <div
                      style={{
                        marginTop: 12,
                        borderRadius: 10,
                        padding: 10,
                        background: 'rgba(11, 13, 18, 0.76)',
                        border: '1px solid rgba(255, 255, 255, 0.094)',
                      }}
                    >
                      <div
                        style={{
                          borderRadius: 8,
                          background: '#FAFBFD',
                          padding: '12px 14px',
                          color: '#181C24',
                          fontSize: 11.5,
                          lineHeight: 1.6,
                        }}
                      >
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>项目交付待办</div>
                        <div style={{ color: '#4B5565' }}>
                          <div>明天下午 3 点提交项目进度报告。</div>
                          <div>周五上午 10 点与设计团队确认交付清单。</div>
                          <div>请在下周一之前发出评审邀请。</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div
                  style={{
                    paddingTop: 12,
                    borderTop: '1px solid rgba(255, 255, 255, 0.075)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <CheckCircle2 size={16} color="#34D399" />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="pg-btn pg-btn-secondary pg-btn-sm"
                      onClick={() => setOcrShowTodos(false)}
                    >
                      收起待办
                    </button>
                    <button
                      type="button"
                      className="pg-btn pg-btn-primary pg-btn-sm"
                      onClick={() => onNotify('已再次复制识别文本')}
                    >
                      再次复制
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 60% */}
              <div style={{ minWidth: 0, padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Card 1: Auto Added */}
                <div
                  style={{
                    borderRadius: 12,
                    padding: 14,
                    background: 'rgba(255, 255, 255, 0.043)',
                    border: '1px solid rgba(255, 255, 255, 0.094)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#34D399',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <CheckCircle2 size={15} /> 已自动添加 {2 + addedExtras.length} 项
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="pg-btn pg-btn-secondary pg-btn-sm"
                        style={{ height: 26, fontSize: 11.5 }}
                        onClick={() => onNotify('已在 macOS 提醒事项中定位已添加任务')}
                      >
                        查看
                      </button>
                      <button
                        type="button"
                        className="pg-btn pg-btn-secondary pg-btn-sm"
                        style={{ height: 26, fontSize: 11.5 }}
                        onClick={() => {
                          setAddedExtras([]);
                          onNotify('已撤销最近一条自动添加');
                        }}
                      >
                        撤销
                      </button>
                    </div>
                  </div>
                  <div className="mono tabular-nums" style={{ fontSize: 12, color: '#A8B0C2', lineHeight: 1.8 }}>
                    <div>提交项目进度报告 · 12月4日 周五 15:00</div>
                    <div>与设计团队确认交付清单 · 12月4日 周五 10:00</div>
                    {addedExtras.map((item) => (
                      <div key={item}>{item} · 已写入「工作」列表</div>
                    ))}
                  </div>
                </div>

                {/* Card 2: Needs Review */}
                <div
                  style={{
                    borderRadius: 12,
                    padding: 16,
                    background: 'rgba(255, 255, 255, 0.043)',
                    border: '1px solid rgba(255, 255, 255, 0.094)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 12,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#FBBF24',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <AlertCircle size={15} /> 还有 {addedExtras.length ? 1 : 2} 项需要确认
                    </span>
                    <List size={15} color="#5B98FF" />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 11.5, color: '#727B8E', marginBottom: 4 }}>标题</div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          background: 'rgba(10, 12, 18, 0.52)',
                          border: '1px solid rgba(255, 255, 255, 0.094)',
                          borderRadius: 8,
                          padding: '8px 12px',
                        }}
                      >
                        <input
                          type="text"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          aria-label="待办标题"
                          style={{
                            flex: 1,
                            background: 'transparent',
                            border: 0,
                            outline: 'none',
                            color: '#F1F3F8',
                            fontSize: 13,
                            fontFamily: 'inherit',
                          }}
                        />
                        <Pencil size={13} color="#727B8E" />
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: 11.5, color: '#727B8E', marginBottom: 4 }}>原文</div>
                      <div
                        style={{
                          borderRadius: 8,
                          padding: '7px 12px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          fontSize: 12.5,
                          color: '#A8B0C2',
                        }}
                      >
                        项目交付待办
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 11.5, color: '#727B8E', marginBottom: 4 }}>日期</div>
                        <div
                          className="mono tabular-nums"
                          style={{
                            borderRadius: 8,
                            padding: '7px 12px',
                            background: 'rgba(10, 12, 18, 0.52)',
                            border: '1px solid rgba(255, 255, 255, 0.094)',
                            fontSize: 12.5,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <Calendar size={13} color="#727B8E" /> 2026/12/3
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11.5, color: '#727B8E', marginBottom: 4 }}>时间</div>
                        <div
                          style={{
                            borderRadius: 8,
                            padding: '7px 12px',
                            background: 'rgba(10, 12, 18, 0.52)',
                            border: '1px solid rgba(255, 255, 255, 0.094)',
                            fontSize: 12.5,
                            color: '#A8B0C2',
                          }}
                        >
                          选择时间
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: 6,
                        flexWrap: 'wrap',
                        gap: 8,
                      }}
                    >
                      <span style={{ fontSize: 12, color: '#A8B0C2' }}>
                        添加到提醒事项：<strong style={{ color: '#F1F3F8' }}>工作</strong>
                      </span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="pg-btn pg-btn-ghost pg-btn-sm"
                          onClick={() => onNotify('已忽略此条待办')}
                        >
                          忽略此项
                        </button>
                        <button
                          type="button"
                          className="pg-btn pg-btn-primary pg-btn-sm"
                          onClick={() => {
                            if (!addedExtras.includes(reviewTitle)) {
                              setAddedExtras((prev) => [...prev, reviewTitle]);
                            }
                            onNotify(`已写入 macOS「工作」列表：${reviewTitle}`);
                          }}
                        >
                          确认并添加
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: STANDALONE TRANSLATE (matches pastego.ai.studio Tab 4 Step 2 1:1) */}
      {mode === 'translate' && (
        <div className="pg-glass-window">
          {/* 52px Header */}
          <div
            style={{
              height: 52,
              padding: '0 16px',
              background: 'rgba(24, 27, 36, 0.64)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.075)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <TrafficLights />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={16} color="#5B98FF" />
                <span style={{ fontSize: 14, fontWeight: 600, color: '#F1F3F8' }}>独立翻译</span>
                <span className="mono" style={{ fontSize: 11.5, color: '#727B8E' }}>
                  ⌃⌥T
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                onClick={() => setTrShowImage((v) => !v)}
                className="pg-btn pg-btn-ghost pg-btn-sm"
                style={{ color: trShowImage ? '#5B98FF' : '#A8B0C2' }}
              >
                <ImageIcon size={14} />
                <span>{trShowImage ? '收起原图' : '查看原图'}</span>
              </button>
              <button
                type="button"
                aria-label="翻译设置"
                onClick={() => setTrSettingsOpen((v) => !v)}
                className="pg-btn pg-btn-ghost"
                style={{
                  width: 32,
                  height: 32,
                  padding: 0,
                  borderRadius: 8,
                  color: trSettingsOpen ? '#5B98FF' : '#A8B0C2',
                }}
              >
                <Settings size={16} />
              </button>
            </div>

            {/* Settings Popover */}
            {trSettingsOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 48,
                  right: 14,
                  zIndex: 25,
                  width: 260,
                  padding: 14,
                  borderRadius: 12,
                  background: 'rgba(20, 24, 34, 0.97)',
                  backdropFilter: 'blur(28px)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  boxShadow: '0 22px 48px rgba(0, 0, 0, 0.82)',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 10 }}>翻译窗口偏好</div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    fontSize: 12.5,
                  }}
                >
                  <span>触发后自动翻译</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={trAutoTranslate}
                    className="pg-switch"
                    onClick={() => setTrAutoTranslate((v) => !v)}
                  >
                    <span className="pg-switch-knob" />
                  </button>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    fontSize: 12.5,
                  }}
                >
                  <span>自动复制译文</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={trAutoCopy}
                    className="pg-switch"
                    onClick={() => setTrAutoCopy((v) => !v)}
                  >
                    <span className="pg-switch-knob" />
                  </button>
                </div>
                <div style={{ fontSize: 11.5, color: '#727B8E', lineHeight: 1.55 }}>
                  设备端离线翻译；与 OCR 互不联动，可在「设置 → 翻译」自定义默认动作。
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: 16 }}>
            {/* Language Direction Bar */}
            <div
              style={{
                marginBottom: 14,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                borderRadius: 10,
                padding: '8px 12px',
                background: 'rgba(255, 255, 255, 0.043)',
                border: '1px solid rgba(255, 255, 255, 0.094)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    borderRadius: 7,
                    padding: '4px 10px',
                    fontSize: 12.5,
                    fontWeight: 500,
                    background: 'rgba(10, 12, 18, 0.52)',
                    color: '#F1F3F8',
                    border: '1px solid rgba(255, 255, 255, 0.094)',
                  }}
                >
                  <span>{trSwapped ? '简体中文' : '自动检测'}</span>
                  <ChevronDown size={13} color="#727B8E" />
                </span>

                <button
                  type="button"
                  aria-label="互换源语言与目标语言"
                  onClick={() => {
                    const nextSwapped = !trSwapped;
                    setTrSwapped(nextSwapped);
                    setTrSource(nextSwapped ? DEFAULT_TR_TARGET : DEFAULT_TR_SOURCE);
                  }}
                  className="pg-btn pg-btn-ghost"
                  style={{ width: 28, height: 28, padding: 0, borderRadius: 7, color: '#A8B0C2' }}
                >
                  <ArrowLeftRight size={14} />
                </button>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    borderRadius: 7,
                    padding: '4px 10px',
                    fontSize: 12.5,
                    fontWeight: 500,
                    background: 'rgba(10, 12, 18, 0.52)',
                    color: '#5B98FF',
                    border: '1px solid rgba(255, 255, 255, 0.094)',
                  }}
                >
                  <span>{trSwapped ? 'English' : '简体中文'}</span>
                  <ChevronDown size={13} color="#5B98FF" />
                </span>
              </div>

              <span style={{ fontSize: 11.5, color: '#727B8E' }}>
                Apple 本地设备端引擎 · 独立窗口
              </span>
            </div>

            {/* Dual-Pane Grid */}
            <div
              className="pg-hud-split"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
              }}
            >
              {/* Left Source Pane */}
              <div
                style={{
                  minWidth: 0,
                  minHeight: 290,
                  borderRadius: 12,
                  padding: 16,
                  background: 'rgba(255, 255, 255, 0.043)',
                  border: '1px solid rgba(255, 255, 255, 0.094)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, fontWeight: 500, color: '#727B8E' }}>原文 · 截屏取词</span>
                    <span className="mono tabular-nums" style={{ fontSize: 11.5, color: '#727B8E' }}>
                      {trSource.length} 个字符
                    </span>
                  </div>
                  <textarea
                    value={trSource}
                    onChange={(e) => setTrSource(e.target.value)}
                    placeholder="粘贴或输入要翻译的文字..."
                    aria-label="翻译原文输入区"
                    style={{
                      marginTop: 12,
                      flex: 1,
                      width: '100%',
                      resize: 'none',
                      border: 0,
                      outline: 'none',
                      background: 'transparent',
                      color: '#F1F3F8',
                      caretColor: '#5B98FF',
                      fontSize: 14,
                      lineHeight: 1.75,
                      fontFamily: 'inherit',
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: 16,
                    paddingTop: 12,
                    borderTop: '1px solid rgba(255, 255, 255, 0.075)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <button
                    type="button"
                    className="pg-btn pg-btn-ghost pg-btn-sm"
                    style={{ color: '#A8B0C2', padding: '0 8px' }}
                    onClick={() => setTrSource('')}
                  >
                    <Eraser size={13} />
                    <span>清空</span>
                  </button>
                  <button
                    type="button"
                    className="pg-btn pg-btn-secondary pg-btn-sm"
                    onClick={() => onNotify('已复制原文')}
                  >
                    <Copy size={13} />
                    <span>复制原文</span>
                  </button>
                </div>
              </div>

              {/* Right Target Pane */}
              <div
                style={{
                  minWidth: 0,
                  minHeight: 290,
                  borderRadius: 12,
                  padding: 16,
                  background: 'rgba(255, 255, 255, 0.043)',
                  border: '1px solid rgba(255, 255, 255, 0.094)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: '#727B8E' }}>
                    译文 · {trSwapped ? 'English' : '简体中文'}
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontSize: 14,
                      lineHeight: 1.75,
                      color: '#F1F3F8',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {translatedPreview}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    paddingTop: 12,
                    borderTop: '1px solid rgba(255, 255, 255, 0.075)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <button
                    type="button"
                    className="pg-btn pg-btn-ghost pg-btn-sm"
                    style={{ color: '#A8B0C2', padding: '0 8px' }}
                    onClick={() => onNotify('已使用 Apple 设备端引擎重新翻译')}
                  >
                    重新翻译
                  </button>
                  <button
                    type="button"
                    className="pg-btn pg-btn-primary pg-btn-sm"
                    style={{ height: 32, padding: '0 14px' }}
                    onClick={() => onNotify('已复制译文')}
                  >
                    <Copy size={13} />
                    <span>复制译文</span>
                  </button>
                </div>
              </div>
            </div>

            {trShowImage && (
              <div
                style={{
                  marginTop: 14,
                  borderRadius: 12,
                  padding: 14,
                  background: 'rgba(11, 13, 18, 0.76)',
                  border: '1px solid rgba(255, 255, 255, 0.094)',
                }}
              >
                <div
                  style={{
                    borderRadius: 9,
                    background: '#FAFBFD',
                    padding: '18px 22px',
                    color: '#181C24',
                    boxShadow: '0 12px 28px -8px rgba(0, 0, 0, 0.5)',
                    maxWidth: 580,
                    margin: '0 auto',
                    border: '1px solid rgba(15, 23, 42, 0.08)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 10,
                      paddingBottom: 8,
                      borderBottom: '1px solid #E5E7EB',
                      fontSize: 11.5,
                      color: '#6B7280',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#111827' }}>Release Notes · Draft</span>
                    <span className="mono" style={{ fontSize: 10.5, color: '#2F6FEB', background: '#EFF6FF', padding: '2px 7px', borderRadius: 4 }}>
                      划屏选区 640 × 180
                    </span>
                  </div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.7, color: '#1F2937' }}>
                    Ship the standalone Translate window with its own global shortcut so users can translate any screen region or pasted text without invoking OCR.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
