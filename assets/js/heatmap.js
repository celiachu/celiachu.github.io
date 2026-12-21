(() => {
  const root = document.getElementById('heatmap');
  const selector = document.getElementById('yearSelector');
  if (!root || !selector) return;

  const posts = JSON.parse(root.dataset.posts || '[]');
  if (!posts.length) {
    root.textContent = root.dataset.empty || 'No articles yet.';
    return;
  }

  const byDay = new Map();
  const years = new Set();
  for (const post of posts) {
    years.add(post.date.slice(0, 4));
    const day = byDay.get(post.date) || [];
    day.push(post);
    byDay.set(post.date, day);
  }
  for (const year of [...years].sort().reverse()) {
    selector.add(new Option(year, year));
  }

  const isZh = root.dataset.lang === 'zh';
  const monthNames = isZh
    ? ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dowLabels = isZh ? ['', '一', '', '三', '', '五', ''] : ['', 'Mon', '', 'Wed', '', 'Fri', ''];
  const pad = n => String(n).padStart(2, '0');
  const fmtDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  function render(year) {
    const days = [...byDay.entries()]
      .filter(([date]) => date.startsWith(year))
      .map(([date, list]) => ({
        date,
        words: list.reduce((sum, p) => sum + p.wordCount, 0),
        titles: list.map(p => p.title).join(' / ')
      }));
    const maxWords = Math.max(...days.map(d => d.words), 1);
    const levelOf = words =>
      words < maxWords * 0.25 ? 1
      : words < maxWords * 0.5 ? 2
      : words < maxWords * 0.75 ? 3 : 4;

    // 周一起始的第一列，对齐到 1 月 1 日之前的最近周一
    const jan1 = new Date(Number(year), 0, 1);
    const start = new Date(jan1);
    start.setDate(jan1.getDate() - ((jan1.getDay() + 6) % 7));
    const dec31 = new Date(Number(year), 11, 31);

    const byDate = new Map(days.map(d => [d.date, d]));
    const weeks = [];
    const cursor = new Date(start);
    while (cursor <= dec31 || weeks.length === 0 || weeks[weeks.length - 1].length < 7) {
      const col = [];
      for (let i = 0; i < 7 && cursor <= dec31; i++, cursor.setDate(cursor.getDate() + 1)) {
        col.push(new Date(cursor));
      }
      if (col.length) weeks.push(col);
      if (cursor > dec31) break;
    }

    const esc = value => String(value).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    let monthsHtml = '';
    let lastMonth = -1;
    weeks.forEach((col) => {
      const month = col[0].getMonth();
      monthsHtml += `<span>${month !== lastMonth ? monthNames[month] : ''}</span>`;
      lastMonth = month;
    });

    let gridHtml = '';
    weeks.forEach((col) => {
      for (const day of col) {
        const key = fmtDate(day);
        const entry = byDate.get(key);
        if (!entry) {
          gridHtml += '<span class="gh-cell" title=""></span>';
          continue;
        }
        const words = (entry.words / 1000).toFixed(1);
        const title = `${key} · ${words} ${root.dataset.wordLabel}\n${entry.titles}`;
        gridHtml += `<span class="gh-cell l${levelOf(entry.words)}" title="${esc(title)}"></span>`;
      }
    });

    root.innerHTML = `
      <div class="gh-wrap">
        <div class="gh-dow">${dowLabels.map(l => `<span>${l}</span>`).join('')}</div>
        <div class="gh-main">
          <div class="gh-months">${monthsHtml}</div>
          <div class="gh-grid">${gridHtml}</div>
        </div>
      </div>`;
  }

  selector.addEventListener('change', () => render(selector.value));
  render(selector.value);
})();
