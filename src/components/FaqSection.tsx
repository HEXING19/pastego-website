import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: '支持哪些 Mac 机型和系统版本？',
    a: 'PasteGo 适用于 macOS 14 (Sonoma) 及更高版本系统。你可以在「设置 → 通用」自由设置是否开机自启、是否在 Dock 或菜单栏显示图标。',
  },
  {
    q: '为什么需要“屏幕录制”和“辅助功能”权限？会后台录屏吗？',
    a: '不会。「屏幕录制」只在你按下 ⌃⌥O 或 ⌃⌥T 框选屏幕区域时才读取选区图像；「辅助功能」仅用于在历史列表里按回车后把内容直接粘贴到当前窗口。PasteGo 没有账号系统，也不会把数据发到网上。',
  },
  {
    q: '「独立翻译」收费吗？需要自己配 API Key 吗？',
    a: '免费使用，也不用配 API Key。它用的是 Apple 系统自带的设备端翻译框架，第一次使用某个语种时按需下载一次语言包，之后断网也能在本地直接翻译。',
  },
  {
    q: 'Free 版和 ¥9.9 Pro 版到底差在哪里？',
    a: '剪贴板历史、截图收录、搜索、本地 OCR 识字以及独立离线翻译全部在 Free 版永久免费。只有“把 OCR 识别出来的待办自动写入 macOS 提醒事项”这一项需要 Pro（¥9.9 一次买断）。',
  },
  {
    q: '在爱发电买了以后怎么激活？换电脑怎么办？',
    a: '付款后爱发电会通过私信发送激活码，复制后在 PasteGo 的「设置 → 订阅」里粘贴激活就行。一个码最多同时激活 2 台 Mac；换电脑前在旧设备上点击「解绑这台 Mac」，名额就能立即释放给新电脑。',
  },
  {
    q: '软件更新从哪里来？安全吗？',
    a: '所有正式包与自动更新都发布在 GitHub Releases（HEXING19/PasteGo-releases），并使用独立 EdDSA 数字签名校验文件完整性，防止包被篡改。',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="pg-section" id="faq">
      <div className="pg-container">
        <div className="pg-section-header-center">
          <div className="pg-eyebrow">常见问题</div>
          <h2 className="pg-h2">下载前你可能想了解的事</h2>
        </div>

        <div className="pg-faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`pg-faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="pg-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    color="var(--pg-text-muted)"
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms ease',
                    }}
                  />
                </button>
                {isOpen && <div className="pg-faq-body">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
