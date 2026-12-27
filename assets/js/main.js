// Mobile navigation (smooth scrolling is handled in CSS)
const menu = document.getElementById('menu');
const toggle = document.querySelector('.nav-toggle');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Lightbox
const box = document.getElementById('lightbox');
document.querySelectorAll('.zoom').forEach((button) => {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    const image = box.querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    box.querySelector('p').textContent = button.dataset.caption;
    box.showModal();
  });
});
box.querySelector('.close').addEventListener('click', () => box.close());
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });

// Scroll animations
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll('.card, .insight, .shot').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Charts: figures from the project PDF and dashboard
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const BLUE = '#0b5cad';
const AMBER = '#d98a0b';
const RED = '#a8261b';
const money = (v) => '£' + v.toLocaleString('en-GB', { maximumFractionDigits: 2 });

const views = {
  sales: {
    title: 'Monthly sales',
    note: 'Sales rose from £82K in January to a peak of £116K in August. Monthly values are rounded to the nearest £1K.',
    type: 'bar', labels: months, x: 'Month', y: 'Sales (£ thousands)',
    format: (v) => '£' + v + 'K',
    sets: [{ label: 'Total sales', data: [82, 79, 84, 90, 99, 110, 114, 116, 110, 106, 110, 115], color: BLUE }]
  },
  days: {
    title: 'Average days to pay',
    note: 'Down from 34 days in January to 30 in April, then flat to December. Values are rounded to whole days.',
    type: 'line', labels: months, x: 'Month', y: 'Days',
    format: (v) => v + ' days',
    sets: [{ label: 'Average days to pay', data: [34, 32, 31, 30, 30, 30, 30, 30, 30, 30, 30, 30], color: AMBER }]
  },
  retailers: {
    title: 'Revenue at risk by retailer',
    note: 'Walmart has the largest balance. Costco has the most Very Late revenue.',
    type: 'bar', labels: ['Walmart', 'Costco', 'Walgreens', 'Target'], x: 'Retailer', y: 'Revenue at risk (£)',
    stacked: true, format: money,
    sets: [
      { label: 'Late', data: [14200, 5875, 7625, 2975], color: AMBER },
      { label: 'Very Late', data: [0, 7750, 0, 2362.5], color: RED }
    ]
  },
  brands: {
    title: 'Revenue contribution by brand',
    note: 'Dasani Water leads on revenue share, although Coca-Cola sells the most units.',
    type: 'bar', labels: ['Dasani Water', 'Coca-Cola', 'Diet Coke', 'Sprite', 'Powerade', 'Fanta'], x: 'Brand', y: 'Share of revenue (%)',
    format: (v) => v + '%',
    sets: [{ label: 'Share of revenue', data: [19.27, 18.83, 17.67, 15.55, 14.94, 13.73], color: BLUE }]
  },
  regions: {
    title: 'Revenue by region',
    note: 'West 48.01%, Northeast 32.30%, South 19.69% of revenue.',
    type: 'bar', labels: ['West', 'Northeast', 'South'], x: 'Region', y: 'Revenue (£ thousands)',
    format: (v) => '£' + v.toFixed(2) + 'K',
    sets: [{ label: 'Revenue', data: [582.4, 391.77, 238.85], color: BLUE }]
  }
};

let chart;

function renderTable(view) {
  const head = [view.x, ...view.sets.map((s) => s.label)];
  const rows = view.labels.map((label, i) => [label, ...view.sets.map((s) => view.format(s.data[i]))]);
  const cells = (row, tag) => '<tr>' + row.map((c) => `<${tag}>${c}</${tag}>`).join('') + '</tr>';
  document.getElementById('chart-table').innerHTML =
    `<table><thead>${cells(head, 'th')}</thead><tbody>${rows.map((r) => cells(r, 'td')).join('')}</tbody></table>`;
}

function show(key) {
  const view = views[key];
  document.getElementById('chart-title').textContent = view.title;
  document.getElementById('chart-note').textContent = view.note;
  renderTable(view);

  // If the chart library is blocked or offline, the table still shows the figures
  if (!window.Chart) {
    document.querySelector('.chart-box').hidden = true;
    document.getElementById('chart-table').parentElement.open = true;
    return;
  }
  if (chart) chart.destroy();
  chart = new Chart(document.getElementById('chart'), {
    type: view.type,
    data: {
      labels: view.labels,
      datasets: view.sets.map((s) => ({
        label: s.label, data: s.data, backgroundColor: s.color, borderColor: s.color, pointRadius: 4
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: true },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${view.format(c.parsed.y)}` } }
      },
      scales: {
        x: { stacked: !!view.stacked, title: { display: true, text: view.x } },
        y: {
          stacked: !!view.stacked,
          beginAtZero: view.type === 'bar',
          ...(key === 'days' && { min: 28, max: 36 }),
          title: { display: true, text: view.y }
        }
      }
    }
  });
}

document.querySelectorAll('.tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-pressed', b === button));
    show(button.dataset.chart);
  });
});
show('sales');
