---
layout: single
title: "骑士秘典"
permalink: /knowledge/
author_profile: true
---

<style>
.knowledge-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}

.category-bookmark {
  position: relative;
  border-radius: 6px;
  padding: 22px 22px 18px;
  width: calc(50% - 10px);
  min-width: 260px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  overflow: hidden;
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.category-bookmark:last-child {
  width: 100%;
}

.category-bookmark:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
}

.bookmark-num {
  position: absolute;
  top: 14px;
  right: 18px;
  font-family: "Cinzel", serif;
  font-size: 0.72em;
  letter-spacing: 0.14em;
  opacity: 0.55;
}

.bookmark-icon {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  border: 1px solid rgba(185, 167, 234, 0.28);
  border-radius: 50%;
  background: rgba(185, 167, 234, 0.06);
}

.bookmark-icon svg {
  width: 24px;
  height: 24px;
}

.bookmark-title {
  color: #333;
  font-size: 1.15em;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: 8px;
}

.bookmark-count {
  color: #666;
  font-size: 0.82em;
  letter-spacing: 0.03em;
}

.map-gallery {
  display: none;
  margin-top: 40px;
  padding: 30px;
  background: #fafafa;
  border-radius: 16px;
  border: 1px solid #eee;
}

.map-gallery.active {
  display: block;
}

.map-gallery-title {
  font-size: 1.4em;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid #F5E5E1;
  color: #333;
}

.map-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

.map-item {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.06);
  transition: all 0.3s ease;
  border: 1px solid #eee;
}

.map-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.map-item img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  cursor: zoom-in;
  background: #f5f5f5;
}

.map-item-title {
  padding: 15px;
  font-weight: 500;
  text-align: center;
  color: #444;
  font-size: 0.95em;
}

.modal {
  display: none;
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.92);
  justify-content: center;
  align-items: center;
}

.modal-content {
  max-width: 95%;
  max-height: 95%;
  border-radius: 8px;
}

.close {
  position: absolute;
  top: 15px;
  right: 30px;
  color: #f1f1f1;
  font-size: 40px;
  font-weight: bold;
  cursor: pointer;
}

.close:hover { color: #F5E5E1; }

@media (max-width: 600px) {
  .category-bookmark { width: 100%; }
  .map-grid { grid-template-columns: 1fr; }
}
</style>

<div class="knowledge-container">
  <div class="category-bookmark green" data-category="tencent-pm" onclick="showCategory('tencent-pm')">
    <span class="bookmark-num">CODEX I</span>
    <div class="bookmark-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5" stroke-dasharray="2 2"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z" fill="currentColor" fill-opacity="0.2"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2"/></svg>
    </div>
    <div class="bookmark-title">腾讯产品经理创造营</div>
    <div class="bookmark-count">27 卷秘图 · 点击展开星盘</div>
  </div>

  <div class="category-bookmark green" data-category="vibe-coding" onclick="showCategory('vibe-coding')">
    <span class="bookmark-num">CODEX II</span>
    <div class="bookmark-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.2 3.5V14l-2.2 3-2.2-3V5.5L12 2z" fill="currentColor" fill-opacity="0.12"/><path d="M7 18h10M9.5 21h5"/><path d="M5 7L2.5 10 5 13M19 7l2.5 3-2.5 3"/></svg>
    </div>
    <div class="bookmark-title">Vibe / Spec Coding 初级到高级开发</div>
    <div class="bookmark-count">22 卷秘图 · 点击展开符文剑谱</div>
  </div>

  <div class="category-bookmark pink" data-category="aigc" onclick="showCategory('aigc')">
    <span class="bookmark-num">CODEX III</span>
    <div class="bookmark-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l1.8 6.2 6.2 1.8-6.2 1.8-1.8 6.2-1.8-6.2L2.5 10.5l6.2-1.8L12 2.5z" fill="currentColor" fill-opacity="0.14"/><path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z"/></svg>
    </div>
    <div class="bookmark-title">AIGC · 炼金术与生成艺术</div>
    <div class="bookmark-count">10 卷秘图 · 点击展开星芒</div>
  </div>

  <div class="category-bookmark green" data-category="harness-engineering" onclick="showCategory('harness-engineering')">
    <span class="bookmark-num">CODEX IV</span>
    <div class="bookmark-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
    </div>
    <div class="bookmark-title">Harness Engineering · 驾驭工程</div>
    <div class="bookmark-count">3 卷秘图 · 点击展开机械盾徽</div>
  </div>

  <div class="category-bookmark pink" data-category="reading-notes" onclick="showCategory('reading-notes')">
    <span class="bookmark-num">CODEX V</span>
    <div class="bookmark-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/></svg>
    </div>
    <div class="bookmark-title">读书笔记 · 智者手札</div>
    <div class="bookmark-count">持续编纂中 · 点击展开秘典</div>
  </div>
</div>

<!-- 腾讯产品经理创造营 -->
<div id="tencent-pm" class="map-gallery">
  <h2 class="map-gallery-title"><span class="map-gallery-rune">I</span> 腾讯产品经理创造营 · 产品启蒙与战略</h2>
  <div class="map-grid">
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/01--产品启蒙.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品启蒙</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/02--课程框架.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">课程框架</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/03 什么是产品？什么是产品经理？.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">什么是产品？什么是产品经理？</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/04.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品思维</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/05 校对需求（找）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">校对需求（找）</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/06 预判需求和洞察趋势（找）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">预判需求和洞察趋势</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/07_找（闭坑指南）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">找（闭坑指南）</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/08 比 （向外看）分析市场竞争格局.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">分析市场竞争格局</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/10. 确定产品的商业化模式（比）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">确定产品的商业化模式</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/11比（闭坑）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">比（闭坑）</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/12_做好需求规划.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">做好需求规划</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/13把握需求管理节奏.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">把握需求管理节奏</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/14_产品设计之美（试）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品设计之美（试）</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/15_产品设计避免的弯路（试）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品设计避免的弯路</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/16（试_设计篇）需求落地最后一公里.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">需求落地最后一公里</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/18_(试 运营篇）运营拉动产品增长.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">运营拉动产品增长</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/19（试运营篇）天下武功，唯快不破.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">天下武功，唯快不破</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/20_（试_运营篇）产品风险管理.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品风险管理</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/20_精神篇_哪些品质助产品经理走得更远.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">哪些品质助产品经理走得更远</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/21_腾讯Royal产品经理采访.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">腾讯Royal产品经理采访</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/22_引爆内容型产品，搞定这5个问题就够了.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">引爆内容型产品</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/23_优秀产品经理频出爆款的原因.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">优秀产品经理频出爆款的原因</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/24_总结课--产品设计的方法与实践.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品设计的方法与实践</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/25_总结课--产品经理高效执行的攻略.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品经理高效执行的攻略</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/26_总结课--产品思维分享和应用.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品思维分享和应用</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/进阶.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">进阶</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/腾讯产品/用户分析和竞品分析.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">用户分析和竞品分析</div>
    </div>
  </div>
</div>

<!-- Vibe Coding -->
<div id="vibe-coding" class="map-gallery">
  <h2 class="map-gallery-title"><span class="map-gallery-rune">II</span> Vibe / Spec Coding · 从入门到高阶开发</h2>
  <div class="map-grid">
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/前端1.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">前端1</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/前端2.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">前端2</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/前端3.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">前端3</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/前端4.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">前端4</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/前端5.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">前端5</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/后端1.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">后端1</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/后端2.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">后端2</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/后端3.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">后端3</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/后端4.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">后端4</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/后端5.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">后端5</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/产品补充.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品补充</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/产品补充2.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">产品补充2</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/开发APP.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">开发APP</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/AI爱马仕课程.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">AI爱马仕课程</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级001claude code 快速上手.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级001 Claude Code 快速上手</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级002cc之MCP.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级002 CC之MCP</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级003cc之skill.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级003 CC之Skill</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级004CC之如何让cc长时间工作.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级004 CC之如何让CC长时间工作</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级005CC之agent teams.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级005 CC之Agent Teams</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级006CC之superpower.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级006 CC之Superpower</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级007CC之如何工作流最佳实践.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级007 CC之工作流最佳实践</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/vibe coding/高级008CC之从vibe coding到 spe.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">高级008 从Vibe Coding到SPE</div>
    </div>
  </div>
</div>

<!-- AIGC -->
<div id="aigc" class="map-gallery">
  <h2 class="map-gallery-title"><span class="map-gallery-rune">III</span> AIGC · 生成式智能与创作</h2>
  <div class="map-grid">
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/AI文字生成.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">AI文字生成</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/MJ基础.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">MJ基础</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/文生图基础.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">文生图基础</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/垫图1.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">垫图1</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/垫图2.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">垫图2</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/垫图3.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">垫图3</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/风格统一.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">风格统一</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/主体一致.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">主体一致</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/图片编辑.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">图片编辑</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/AIGC/与光漫剧生图从0到1（在与光AI网站制作）.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">与光漫剧生图从0到1</div>
    </div>
  </div>
</div>

<!-- Harness Engineering -->
<div id="harness-engineering" class="map-gallery">
  <h2 class="map-gallery-title"><span class="map-gallery-rune">IV</span> Harness Engineering · Agent 驾驭工程</h2>
  <div class="map-grid">
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/harness engineering/Harness Engineering01概述.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">Harness Engineering 01 概述</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/harness engineering/002tool use（bash,read edi.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">002 Tool Use</div>
    </div>
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/knowledge/harness engineering/agent_loop001.png loading="lazy" decoding="async" onclick="openModal(this.src)">
      <div class="map-item-title">Agent Loop 001</div>
    </div>
  </div>
</div>

<!-- 读书笔记 -->
<div id="reading-notes" class="map-gallery">
  <h2 class="map-gallery-title"><span class="map-gallery-rune">V</span> 读书笔记 · 智者手札</h2>
  <div class="map-grid">
    <div class="map-item">
      <img src="{{ site.baseurl }}/assets/images/bio-photo.jpg" onclick="openModal(this.src)">
      <div class="map-item-title">待添加</div>
    </div>
  </div>
</div>

<div id="imageModal" class="modal" onclick="closeModal()">
  <span class="close">&times;</span>
  <img class="modal-content" id="modalImage">
</div>

<script>
function showCategory(categoryId) {
  document.querySelectorAll('.map-gallery').forEach(gallery => {
    gallery.classList.remove('active');
  });
  document.getElementById(categoryId).classList.add('active');
  document.querySelectorAll('.category-bookmark').forEach(function (card) {
    card.classList.toggle('is-selected', card.getAttribute('data-category') === categoryId);
  });
  document.getElementById(categoryId).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openModal(imgSrc) {
  var modal = document.getElementById('imageModal');
  var modalImg = document.getElementById('modalImage');
  modal.style.display = 'flex';
  modalImg.src = imgSrc;
}

function closeModal() {
  document.getElementById('imageModal').style.display = 'none';
}

document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});
</script>
