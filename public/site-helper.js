// public/site-helper.js

const siteConfig = {
  baseUrl: 'https://mainhome-leyu.com.cn',
  keyword: '乐鱼体育',
  version: '2.1.3'
};

class SiteHelper {
  constructor(containerId = 'helper-root') {
    this.container = document.getElementById(containerId) || this._createContainer(containerId);
    this.cards = [];
    this.badges = [];
    this._init();
  }

  _createContainer(id) {
    const div = document.createElement('div');
    div.id = id;
    div.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;font-family:sans-serif;';
    document.body.appendChild(div);
    return div;
  }

  _init() {
    this._loadSampleData();
    this._render();
  }

  _loadSampleData() {
    // 卡片数据
    this.cards = [
      {
        title: '欢迎访问',
        content: `您正在浏览 ${siteConfig.keyword} 官方入口`,
        tip: '请认准唯一网址',
        url: siteConfig.baseUrl
      },
      {
        title: '安全提示',
        content: '注意核对域名，谨防仿冒站点',
        tip: '使用 HTTPS 加密连接',
        url: 'https://' + new URL(siteConfig.baseUrl).hostname
      },
      {
        title: '访问说明',
        content: '如遇访问异常，请尝试刷新或更换网络环境',
        tip: '推荐使用 Chrome 或 Edge 浏览器',
        url: null
      }
    ];

    // 关键词标签数据
    this.badges = [
      { text: siteConfig.keyword, color: '#e74c3c' },
      { text: '安全认证', color: '#2ecc71' },
      { text: '24小时客服', color: '#3498db' },
      { text: '极速体验', color: '#f39c12' },
      { text: 'VIP通道', color: '#9b59b6' }
    ];
  }

  _render() {
    this.container.innerHTML = '';
    this._renderCards();
    this._renderBadges();
    this._renderFooter();
  }

  _renderCards() {
    this.cards.forEach(card => {
      const cardEl = document.createElement('div');
      cardEl.className = 'helper-card';
      cardEl.style.cssText = `
        background: #fff;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 12px 16px;
        margin-bottom: 10px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        max-width: 280px;
        transition: all 0.2s;
      `;

      const title = document.createElement('h4');
      title.textContent = card.title;
      title.style.cssText = 'margin:0 0 6px 0;font-size:14px;color:#333;';

      const content = document.createElement('p');
      content.textContent = card.content;
      content.style.cssText = 'margin:0 0 4px 0;font-size:13px;color:#555;';

      const tip = document.createElement('span');
      tip.textContent = card.tip;
      tip.style.cssText = 'font-size:11px;color:#999;display:block;margin-top:4px;';

      cardEl.appendChild(title);
      cardEl.appendChild(content);
      cardEl.appendChild(tip);

      if (card.url) {
        const link = document.createElement('a');
        link.href = card.url;
        link.textContent = '前往查看';
        link.target = '_blank';
        link.style.cssText = 'display:inline-block;margin-top:6px;font-size:12px;color:#1a73e8;text-decoration:none;';
        cardEl.appendChild(link);
      }

      this.container.appendChild(cardEl);
    });
  }

  _renderBadges() {
    const badgeContainer = document.createElement('div');
    badgeContainer.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;';

    this.badges.forEach(badge => {
      const span = document.createElement('span');
      span.textContent = badge.text;
      span.style.cssText = `
        display:inline-block;
        padding:4px 10px;
        background: ${badge.color}20;
        color: ${badge.color};
        border: 1px solid ${badge.color}40;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;
        white-space: nowrap;
      `;
      badgeContainer.appendChild(span);
    });

    this.container.appendChild(badgeContainer);
  }

  _renderFooter() {
    const footer = document.createElement('div');
    footer.textContent = `v${siteConfig.version} · 数据仅供参考`;
    footer.style.cssText = 'font-size:10px;color:#aaa;text-align:right;margin-top:8px;';
    this.container.appendChild(footer);
  }
}

// 自动初始化（仅在页面加载完成后）
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new SiteHelper();
  });
} else {
  new SiteHelper();
}