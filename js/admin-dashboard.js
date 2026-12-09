/* ============================================================
 * 文件：js/admin-dashboard.js 仪表盘脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 功能：统计卡片 + ECharts 图表（数据全部来自统计接口，不写死）
 * ============================================================ */
'use strict';

(async function () {
  try {
  const r = await wcrAPI.get('/api/admin/stat/overview');
  if (r.code !== 0) return;
  const d = r.data;

  document.getElementById('stArticles').textContent = d.articles;
  document.getElementById('stUsers').textContent = d.users;
  document.getElementById('stComments').textContent = d.comments;
  document.getElementById('stViews').textContent = d.views;

  /* 图表1：各分类文章数量（柱状） */
  const chart1 = echarts.init(document.getElementById('chartCategory'));
  chart1.setOption({
    tooltip: {},
    grid: { left: 40, right: 16, top: 20, bottom: 28 },
    xAxis: { type: 'category', data: d.byCategory.map((x) => x.name) },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      type: 'bar', data: d.byCategory.map((x) => x.value),
      itemStyle: { color: '#ea6f5a', borderRadius: [4, 4, 0, 0] },
      barWidth: 26
    }]
  });

  /* 图表2：近 7 天发布趋势（折线） */
  const chart2 = echarts.init(document.getElementById('chartRecent'));
  chart2.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: 40, right: 16, top: 20, bottom: 28 },
    xAxis: { type: 'category', data: d.recent.map((x) => x.day.slice(5)) },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      type: 'line', data: d.recent.map((x) => x.count),
      smooth: true, areaStyle: { opacity: 0.15 },
      itemStyle: { color: '#5a8bea' }, lineStyle: { color: '#5a8bea' }
    }]
  });

  window.addEventListener('resize', () => { chart1.resize(); chart2.resize(); });
  } catch (e) {
    document.title = 'DASH_ERR: ' + e.message;
  }
})();
