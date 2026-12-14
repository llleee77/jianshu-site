/* ============================================================
 * 文件：js/premium.js 优选页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-14
 * 大模型：GLM（WorkBuddy）
 * 功能：重磅推荐（浏览量前 4）与优选榜（点赞前 6）渲染
 * ============================================================ */
'use strict';

(async function init() {
  /* 重磅推荐：浏览量最高的 4 篇 */
  const hot = await wcrAPI.get('/api/article/list?page=1&size=4&sort=views');
  if (hot.code === 0) {
    document.getElementById('wcrHotList').innerHTML = hot.data.list.map((a) => `
      <a class="wcr_premium_card" href="detail.html?id=${a.id}">
        <img class="wcr_premium_cover" src="${a.cover}" alt="封面">
        <div class="wcr_premium_info">
          <h4>${wcrEsc(a.title)}</h4>
          <p>${wcrEsc(a.abstract)}</p>
          <div class="wcr_card_meta">
            <span class="wcr_meta_name">${wcrEsc(a.author)}</span>
            <span>${wcrFormatNum(a.views)} 阅读</span>
            <span>${a.likes || 0} 赞</span>
          </div>
        </div>
      </a>`).join('');
  }

  /* 优选榜：点赞最高的 6 篇（接口按点赞降序） */
  const rank = await wcrAPI.get('/api/article/list?page=1&size=6&sort=likes');
  if (rank.code === 0) {
    document.getElementById('wcrRankList').innerHTML = rank.data.list.map((a, i) => `
      <a class="wcr_rank_item" href="detail.html?id=${a.id}">
        <span class="wcr_rank_num wcr_rank_${i < 3 ? i + 1 : 'n'}">${i + 1}</span>
        <div class="wcr_rank_info">
          <div class="wcr_rank_title">${wcrEsc(a.title)}</div>
          <div class="wcr_rank_meta">${wcrEsc(a.author)} · ${wcrFormatNum(a.views)} 阅读 · ${a.likes} 赞</div>
        </div>
        <span class="wcr_rank_diamond"><i class="bi bi-gem"></i> ${a.diamonds ? a.diamonds.toFixed(1) : '0.0'}</span>
      </a>`).join('');
  }
})();
