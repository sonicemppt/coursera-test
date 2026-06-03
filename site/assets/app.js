const budgetInput = document.querySelector('#budget');
const marketInput = document.querySelector('#market');
const aovInput = document.querySelector('#aov');
const revenueOutput = document.querySelector('#revenue');
const ordersOutput = document.querySelector('#orders');
const ruleList = document.querySelector('#rule-list');
const ruleCount = document.querySelector('#rule-count');
const ruleRoas = document.querySelector('#rule-roas');
const ruleBudget = document.querySelector('#rule-budget');
const ruleFilters = document.querySelectorAll('.rule-filter');
const reportBody = document.querySelector('#report-body');
const reportCount = document.querySelector('#report-count');
const reportSpend = document.querySelector('#report-spend');
const reportRoas = document.querySelector('#report-roas');
const exportReportButton = document.querySelector('#export-report');
const planProductInput = document.querySelector('#plan-product');
const planMarketInput = document.querySelector('#plan-market');
const planObjectiveInput = document.querySelector('#plan-objective');
const planBudgetInput = document.querySelector('#plan-budget');
const planIdOutput = document.querySelector('#plan-id');
const planSummaryOutput = document.querySelector('#plan-summary');
const planChannelsOutput = document.querySelector('#plan-channels');
const launchChecklistOutput = document.querySelector('#launch-checklist');

const formatCurrency = (value) => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
}).format(value);

const formatNumber = (value) => new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
}).format(value);

const campaigns = [
  {
    name: 'US Summer Launch',
    subtitle: '视频素材 A/B 测试',
    market: 'US',
    channel: 'Meta + TikTok',
    spend: 12840,
    roas: 5.1,
    cpa: 8.9,
    inventory: '充足',
    action: 'scale',
    label: '提高预算 18%',
    budgetShift: 2310,
    reason: 'ROAS 连续 3 天高于目标，库存充足，可优先扩量短视频素材组。',
  },
  {
    name: 'UK Brand Defense',
    subtitle: '品牌词与竞品词',
    market: 'UK',
    channel: 'Google Search',
    spend: 4260,
    roas: 3.4,
    cpa: 12.6,
    inventory: '正常',
    action: 'watch',
    label: '保留观察',
    budgetShift: 0,
    reason: '品牌词表现稳定，但竞品词 CPA 偏高，建议先维持预算并收紧搜索词。',
  },
  {
    name: 'DE Prime Retargeting',
    subtitle: '站内再营销',
    market: 'DE',
    channel: 'Amazon DSP',
    spend: 2980,
    roas: 2.2,
    cpa: 18.4,
    inventory: '偏低',
    action: 'pause',
    label: '暂停低效组',
    budgetShift: -780,
    reason: '再营销频次升高且库存不足，建议暂停低效广告组并迁移预算。',
  },
  {
    name: 'SEA Creator Spark',
    subtitle: '达人素材放量',
    market: 'SEA',
    channel: 'TikTok Ads',
    spend: 6480,
    roas: 4.7,
    cpa: 6.8,
    inventory: '充足',
    action: 'scale',
    label: '复制素材扩量',
    budgetShift: 1260,
    reason: '达人素材带来更低首购成本，可复制到相似兴趣人群并增加预算。',
  },
];

const marketPlaybooks = {
  US: {
    currency: 'USD',
    audience: '高意向独立站访客 + 相似购买人群',
    channels: [
      ['Meta Ads', 0.38, '冷启动兴趣包 + Advantage+ Shopping Campaign'],
      ['Google Shopping', 0.32, 'PMax + 品牌词 Search 防守'],
      ['TikTok Ads', 0.22, '达人短视频 Spark Ads'],
      ['Amazon DSP', 0.08, '站内再营销和竞品受众'],
    ],
  },
  UK: {
    currency: 'USD',
    audience: '品牌搜索人群 + 英国高转化兴趣包',
    channels: [
      ['Google Search', 0.36, '品牌词、竞品词和购物广告组合'],
      ['Meta Ads', 0.32, '目录广告 + 类目兴趣扩量'],
      ['TikTok Ads', 0.18, 'UGC 测试和再营销'],
      ['Amazon DSP', 0.14, '站内浏览再营销'],
    ],
  },
  DE: {
    currency: 'USD',
    audience: '德语落地页访客 + 类目购买意图人群',
    channels: [
      ['Google Shopping', 0.42, 'PMax 优先，配合德语素材'],
      ['Meta Ads', 0.28, '德语 Catalog Ads 和 Lookalike'],
      ['Amazon DSP', 0.20, '站内再营销和竞品 ASIN'],
      ['TikTok Ads', 0.10, '低预算创意探索'],
    ],
  },
  SEA: {
    currency: 'USD',
    audience: 'TikTok Shop 行为人群 + 本地达人粉丝',
    channels: [
      ['TikTok Ads', 0.46, '达人素材 Spark Ads 和直播间引流'],
      ['Meta Ads', 0.26, '兴趣包扩量和再营销'],
      ['Google Shopping', 0.18, '品牌搜索和 Shopping 防守'],
      ['Marketplace Ads', 0.10, '平台站内广告补量'],
    ],
  },
};

const objectivePlaybooks = {
  prospecting: {
    label: '新客冷启动',
    suffix: 'PROSPECTING',
    checklist: [
      '确认冷启动素材至少包含 3 条视频、2 张图文和 2 套主文案。',
      '首周预算按渠道分层消耗，单素材未达 1,000 impressions 前不提前下结论。',
      '落地页首屏必须包含价格锚点、物流时效、退换承诺和真实评价。',
    ],
  },
  retargeting: {
    label: '站内再营销',
    suffix: 'RETARGETING',
    checklist: [
      '确认 Pixel / Tag / CAPI 事件覆盖 ViewContent、AddToCart、Purchase。',
      '按 3 天、7 天、30 天拆分再营销窗口，避免频次过高。',
      '再营销素材优先展示优惠、库存紧迫感和用户评价。',
    ],
  },
  brand: {
    label: '品牌词防守',
    suffix: 'BRAND-DEFENSE',
    checklist: [
      '确认品牌词、竞品词和否定词列表已经同步到 Search Campaign。',
      '独立监控品牌词 Impression Share，低于 85% 时提高防守预算。',
      '落地页标题、SEO Title 和广告文案保持品牌命名一致。',
    ],
  },
};

function updateForecast() {
  const budget = Number(budgetInput.value);
  const marketFactor = Number(marketInput.value);
  const aov = Math.max(Number(aovInput.value) || 1, 1);
  const roas = 4.8 * marketFactor;
  const revenue = budget * roas;
  const orders = revenue / aov;

  revenueOutput.textContent = formatCurrency(revenue);
  ordersOutput.textContent = formatNumber(orders);
}

function getActionClass(action) {
  if (action === 'watch') return 'warn';
  if (action === 'pause') return 'warn';
  return '';
}

function getRuleActionClass(action) {
  if (action === 'watch') return 'watch';
  if (action === 'pause') return 'pause';
  return '';
}


function slugify(value) {
  return String(value)
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36) || 'PRODUCT';
}

function renderLaunchPlan() {
  const market = planMarketInput.value;
  const objective = planObjectiveInput.value;
  const budget = Math.max(Number(planBudgetInput.value) || 0, 0);
  const product = slugify(planProductInput.value);
  const marketPlaybook = marketPlaybooks[market];
  const objectivePlaybook = objectivePlaybooks[objective];
  const campaignId = `${market}-${objectivePlaybook.suffix}-${product}`;

  planIdOutput.textContent = campaignId;
  planSummaryOutput.textContent = `${objectivePlaybook.label}计划面向${marketPlaybook.audience}，建议以 ${formatCurrency(budget)} 月预算启动，首周重点验证素材点击率、加购率和首购 CPA。`;

  planChannelsOutput.innerHTML = marketPlaybook.channels.map(([channel, ratio, tactic]) => {
    const channelBudget = budget * ratio;
    const percent = Math.round(ratio * 100);

    return `
      <article class="plan-channel">
        <header><strong>${channel}</strong><span>${percent}%</span></header>
        <div class="track"><div class="fill" style="--w: ${percent}%"></div></div>
        <span>${formatCurrency(channelBudget)} · ${tactic}</span>
      </article>
    `;
  }).join('');

  launchChecklistOutput.innerHTML = [
    `Campaign 命名使用 ${campaignId}，并同步到广告平台、UTM 和内部周报。`,
    `按 ${market} 市场检查币种、语言、本地物流承诺和售后政策。`,
    ...objectivePlaybook.checklist,
  ].map((item) => `<li>${item}</li>`).join('');
}

function renderRules(filter = 'all') {
  const visibleCampaigns = campaigns.filter((campaign) => {
    return filter === 'all' || campaign.action === filter;
  });

  const totalRoas = visibleCampaigns.reduce((sum, campaign) => sum + campaign.roas, 0);
  const totalBudgetShift = visibleCampaigns.reduce((sum, campaign) => sum + campaign.budgetShift, 0);
  const averageRoas = visibleCampaigns.length ? totalRoas / visibleCampaigns.length : 0;

  ruleCount.textContent = formatNumber(visibleCampaigns.length);
  ruleRoas.textContent = `${averageRoas.toFixed(1)}x`;
  ruleBudget.textContent = formatCurrency(totalBudgetShift);

  ruleList.innerHTML = visibleCampaigns.map((campaign) => `
    <article class="rule-item">
      <div>
        <h3>${campaign.name}</h3>
        <div class="rule-meta">${campaign.market} · ${campaign.channel} · ROAS ${campaign.roas}x · CPA $${campaign.cpa} · 库存${campaign.inventory}</div>
        <p class="rule-reason">${campaign.reason}</p>
      </div>
      <strong class="rule-action ${getRuleActionClass(campaign.action)}">${campaign.label}</strong>
    </article>
  `).join('');
}

function renderReport() {
  const totalSpend = campaigns.reduce((sum, campaign) => sum + campaign.spend, 0);
  const weightedRevenue = campaigns.reduce((sum, campaign) => {
    return sum + campaign.spend * campaign.roas;
  }, 0);
  const weightedRoas = totalSpend ? weightedRevenue / totalSpend : 0;

  reportCount.textContent = formatNumber(campaigns.length);
  reportSpend.textContent = formatCurrency(totalSpend);
  reportRoas.textContent = `${weightedRoas.toFixed(1)}x`;

  reportBody.innerHTML = campaigns.map((campaign) => `
    <tr>
      <td><strong>${campaign.name}</strong><span>${campaign.subtitle}</span></td>
      <td>${campaign.market}</td>
      <td>${campaign.channel}</td>
      <td>${formatCurrency(campaign.spend)}</td>
      <td>${campaign.roas.toFixed(1)}x</td>
      <td><span class="badge ${getActionClass(campaign.action)}">${campaign.label}</span></td>
    </tr>
  `).join('');
}

function buildReportCsv() {
  const columns = ['Campaign', 'Market', 'Channel', 'Spend', 'ROAS', 'CPA', 'Inventory', 'Recommendation'];
  const rows = campaigns.map((campaign) => [
    campaign.name,
    campaign.market,
    campaign.channel,
    campaign.spend,
    campaign.roas,
    campaign.cpa,
    campaign.inventory,
    campaign.label,
  ]);

  return [columns, ...rows].map((row) => {
    return row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',');
  }).join('\n');
}

function exportReportCsv() {
  const blob = new Blob([buildReportCsv()], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'overseas-ads-report.csv';
  link.click();
  URL.revokeObjectURL(url);
}

[budgetInput, marketInput, aovInput].forEach((input) => {
  input.addEventListener('input', updateForecast);
});

[planProductInput, planMarketInput, planObjectiveInput, planBudgetInput].forEach((input) => {
  input.addEventListener('input', renderLaunchPlan);
  input.addEventListener('change', renderLaunchPlan);
});

ruleFilters.forEach((button) => {
  button.addEventListener('click', () => {
    ruleFilters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    renderRules(button.dataset.filter);
  });
});

exportReportButton.addEventListener('click', exportReportCsv);

updateForecast();
renderLaunchPlan();
renderRules();
renderReport();
