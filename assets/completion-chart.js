'use strict';

function completionChart(days, monthly) {
  const chart = el('ol', undefined, 'completion-chart');
  chart.setAttribute('aria-label', monthly ? 'Completions by month' : 'Completions by day');
  const highest = Math.max(1, ...days.map(day => day.completed));
  const dateFormat = new Intl.DateTimeFormat(undefined, monthly ?
    {month:'short', year:'2-digit'} : {month:'short', day:'numeric'});
  const labelInterval = Math.ceil(days.length / 7);
  days.forEach(({day, completed:count}, index) => {
    const label = dateFormat.format(new Date(day + 'T12:00:00'));
    const point = el('li');
    const column = el('span', undefined, 'completion-column');
    const bar = el('span', undefined, 'completion-bar');
    const caption = el('span', label, 'completion-date');
    point.title = label + ' · ' + count + ' completed';
    point.setAttribute('aria-label', point.title);
    bar.style.setProperty('--value', count / highest * 100 + '%');
    bar.toggleAttribute('data-empty', !count);
    if (count && days.length <= 12) bar.append(el('span', count.toLocaleString(), 'completion-value'));
    column.append(bar);
    if (index % labelInterval !== 0 && index !== days.length - 1) caption.classList.add('sr-only');
    point.append(column, caption);
    chart.append(point);
  });
  return chart;
}

function monthlyCompletions(days) {
  const months = new Map();
  for (const {day, completed:count} of days) {
    const key = day.slice(0, 7) + '-01';
    months.set(key, (months.get(key) || 0) + count);
  }
  return [...months].map(([day, count]) => ({day, completed:count}));
}

function createStreakHistory() {
  const panel = el('details', undefined, 'streak-overview');
  const summary = el('summary');
  const length = el('strong');
  summary.append(el('span', 'Current streak'), length);
  const current = el('div', undefined, 'streak-detail');
  const past = el('details', undefined, 'past-streaks');
  const pastLabel = el('summary');
  const list = el('div', undefined, 'streak-list');
  past.append(pastLabel, list);
  panel.append(summary, current, past);

  const dateFormat = new Intl.DateTimeFormat(undefined, {month:'short', day:'numeric', year:'numeric'});
  const dateAtNoon = day => new Date(day + 'T12:00:00');
  const days = count => count.toLocaleString() + (count === 1 ? ' day' : ' days');
  let previous;

  function details(streak) {
    const range = dateFormat.formatRange(dateAtNoon(streak.start), dateAtNoon(streak.end));
    const count = streak.completed.toLocaleString() + (streak.completed === 1 ? ' item completed' : ' items completed');
    return [el('p', range), el('p', count)];
  }

  function update(stats) {
    const active = stats.currentStreakDetails;
    const history = stats.pastStreaks;
    const signature = JSON.stringify([active, history]);
    if (signature === previous) return;
    previous = signature;
    length.textContent = days(stats.currentStreak);
    current.replaceChildren(...(active ? details(active) : [el('p', 'No active streak.')]));
    pastLabel.textContent = 'Past streaks (' + history.length.toLocaleString() + ')';
    const expanded = new Set([...list.querySelectorAll('details[open]')].map(row => row.dataset.start));
    list.replaceChildren(...history.map(streak => {
      const row = el('details');
      row.dataset.start = streak.start;
      row.open = expanded.has(streak.start);
      const label = el('summary', days(streak.days) + ' · Ended ' + dateFormat.format(dateAtNoon(streak.end)));
      const body = el('div', undefined, 'streak-detail');
      body.append(...details(streak));
      row.append(label, body);
      return row;
    }));
    if (!history.length) list.append(el('p', 'No past streaks yet.', 'streak-detail'));
  }

  return {panel, update};
}

function createCompletionHistory(stats, totalItems, selected = '7') {
  const timeline = topic('Completion history');
  const chartBody = el('div', undefined, 'chart-body');
  const controls = el('div', undefined, 'chart-controls');
  const total = el('p', undefined, 'completion-total');
  const value = el('strong');
  total.setAttribute('role', 'status');
  total.append(value, ' completed');
  const range = el('select');
  range.setAttribute('aria-label', 'Completion history date range');
  range.append(new Option('Last 7 days', '7'), new Option('Last 30 days', '30'), new Option('All time by month', 'all'));
  range.value = selected;
  const plot = el('div');
  const undated = el('p', undefined, 'file-source');
  const months = monthlyCompletions([...stats.history, ...stats.days]);
  const draw = () => {
    const all = range.value === 'all';
    const days = all ? months : stats.days.slice(-Number(range.value));
    const dated = days.reduce((sum, day) => sum + day.completed, 0);
    value.textContent = (all ? totalItems : dated).toLocaleString();
    plot.replaceChildren(days.length ? completionChart(days, all) :
      el('p', 'No dated completions in this period.', 'chart-empty'));
    const older = totalItems - dated;
    undated.hidden = !all || older <= 0;
    undated.textContent = older === 1 ? '1 completion has no date.' : older.toLocaleString() + ' completions have no date.';
  };
  range.addEventListener('change', draw);
  draw();
  controls.append(total, range);
  chartBody.append(controls, plot, undated);
  timeline.append(chartBody);
  return timeline;
}
