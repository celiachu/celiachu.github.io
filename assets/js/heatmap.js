(() => {
  const chartNode = document.getElementById('heatmap');
  const selector = document.getElementById('yearSelector');
  const panel = document.querySelector('.heatmap-container');
  if (!chartNode || !selector || !panel || !window.echarts) return;

  const posts = JSON.parse(chartNode.dataset.posts || '[]');
  if (!posts.length) {
    chartNode.textContent = chartNode.dataset.empty || 'No articles yet.';
    chartNode.style.height = 'auto';
    return;
  }

  const totals = new Map();
  const years = new Set();
  for (const post of posts) {
    years.add(post.date.slice(0, 4));
    const day = totals.get(post.date) || { words: 0, posts: [] };
    day.words += post.wordCount;
    day.posts.push(post);
    totals.set(post.date, day);
  }

  for (const year of [...years].sort().reverse()) {
    selector.add(new Option(year, year));
  }

  const chart = echarts.init(chartNode, null, { renderer: 'svg' });
  const css = (name, node = document.documentElement) =>
    getComputedStyle(node).getPropertyValue(name).trim();
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function options(year) {
    return {
      animationDuration: 450,
      visualMap: {
        show: false,
        min: 0,
        max: 10000,
        type: 'piecewise',
        splitNumber: 4,
        inRange: {
          color: [1, 2, 3, 4].map(level => css(`--heatmap-cell-${level}`, panel))
        }
      },
      calendar: {
        top: 22,
        left: 38,
        right: 20,
        bottom: 10,
        cellSize: ['auto', 14],
        range: year,
        itemStyle: {
          color: css('--heatmap-cell-empty', panel),
          borderWidth: 3,
          borderColor: css('--theme'),
          borderRadius: 3
        },
        yearLabel: { show: false },
        dayLabel: { firstDay: 1, margin: 8, color: css('--secondary'), fontSize: 11, nameMap: chartNode.dataset.lang },
        monthLabel: { margin: 10, color: css('--secondary'), fontSize: 11, nameMap: chartNode.dataset.lang },
        splitLine: { show: false }
      },
      tooltip: {
        hideDelay: 300,
        enterable: true,
        borderWidth: 0,
        backgroundColor: css('--heatmap-tooltip-bg', panel),
        textStyle: { color: css('--primary'), fontSize: 12, lineHeight: 18 },
        extraCssText: `box-shadow: ${css('--heatmap-tooltip-shadow', panel)}; border-radius: 8px; padding: 10px 12px;`,
        formatter: ({ data }) => {
          const [date] = data;
          const day = totals.get(date);
          const entries = day.posts.map(post => {
            const words = (post.wordCount / 1000).toFixed(1);
            return `<br><a href="${escapeHtml(post.url)}">${escapeHtml(post.title)} · ${words} ${escapeHtml(chartNode.dataset.wordLabel)}</a>`;
          }).join('');
          return `<strong>${escapeHtml(date)}</strong>${entries}`;
        }
      },
      series: {
        type: 'heatmap',
        coordinateSystem: 'calendar',
        data: [...totals.entries()]
          .filter(([date]) => date.startsWith(year))
          .map(([date, day]) => [date, day.words]),
        itemStyle: { borderWidth: 3, borderColor: css('--theme'), borderRadius: 3 },
        emphasis: { itemStyle: { borderColor: css('--primary'), borderWidth: 1 } }
      }
    };
  }

  const redraw = () => chart.setOption(options(selector.value), true);
  selector.addEventListener('change', redraw);
  new MutationObserver(redraw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
  window.addEventListener('resize', () => chart.resize());
  redraw();
})();
