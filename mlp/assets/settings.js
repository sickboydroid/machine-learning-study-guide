'use strict';

function createGuideSettings({request, el, button, whileOpening, programTitles, universe, syncAmbience,
                              onHideCompleted, onStop, flushWrites, finishImport, note}) {
  const get = id => document.getElementById(id);
  const dialog = get('settings-dialog');
  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  const body = dialog.querySelector('.settings-body');
  const choices = [...dialog.querySelectorAll('[data-theme-choice]')];
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const preferenceControls = [...dialog.querySelectorAll('[data-theme-choice], input:not([type=file])')];
  const studyControls = [get('lab-tasks'), get('hide-completed')];
  const themeControls = [get('motion'), get('ambient'), get('volume'), get('chimes')];
  const feedback = get('backup-feedback');
  const preview = get('import-preview');
  const exportButton = get('export-data');
  const importButton = get('import-data');
  const confirmImport = get('confirm-import');
  let theme = 'eclipse';
  let canSave = false;
  let stopped = false;
  let importing = false;
  let selected = 'study';
  let save = Promise.resolve();
  let coverageRequest;
  let progressTimer;
  let progressRequest;
  let backupFile;
  let fileSelection = 0;

  function report(message, error = false) {
    feedback.textContent = message;
    feedback.classList.toggle('error', error);
  }

  function enabled(available) {
    canSave = available;
    for (const control of [...preferenceControls, exportButton, importButton]) control.disabled = !available;
  }

  function persist(path) {
    if (!canSave || stopped) return;
    save = save.then(() => request(path, {method:'POST', keepalive:true}))
      .catch(error => {
        get('settings-status').textContent = error.message;
        if (!dialog.open) note(error.message, true);
      });
  }

  function applyTheme(preference = theme) {
    const choice = choices.find(option => option.dataset.themeChoice === preference) ||
      choices.find(option => option.dataset.themeChoice === 'eclipse');
    theme = choice.dataset.themeChoice;
    for (const option of choices) option.setAttribute('aria-pressed', String(option === choice));
    document.documentElement.dataset.theme = theme === 'system' ? (systemDark.matches ? 'dark' : 'light') : theme;
    get('live-theme-settings').hidden = theme !== 'eclipse';
    universe?.select(theme === 'eclipse');
    syncAmbience?.();
  }

  function applyStudySetting(name, value) {
    get(name).checked = value;
    if (name === 'lab-tasks') document.documentElement.toggleAttribute('data-lab-tasks', value);
    if (name === 'hide-completed') onHideCompleted(value);
  }

  function setStudySetting(name, value) {
    applyStudySetting(name, value);
    persist('study-setting/' + name + '/' + Number(value));
  }

  for (const choice of choices) choice.addEventListener('click', () => {
    applyTheme(choice.dataset.themeChoice);
    persist('theme/' + theme);
  });
  systemDark.addEventListener('change', () => {
    if (theme === 'system') applyTheme();
  });
  for (const input of studyControls) input.addEventListener('change', () => setStudySetting(input.id, input.checked));
  for (const input of themeControls) input.addEventListener('change', () => {
    persist('theme-setting/' + input.id + '/' + (input.type === 'checkbox' ? Number(input.checked) : input.value));
  });
  get('volume').addEventListener('input', () => get('volume-value').value = get('volume').value + '%');

  function showTab(name) {
    selected = name;
    for (const tab of tabs) {
      const active = tab.id === 'tab-' + name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      get(tab.getAttribute('aria-controls')).hidden = !active;
    }
    body.scrollTop = 0;
    stopProgressPolling();
    if (name === 'data' && !stopped) {
      loadCoverage();
      loadDownloadProgress();
    } else coverageRequest?.abort();
  }

  function open(name = selected) {
    get('settings-status').textContent = '';
    get('data-error').textContent = '';
    if (!dialog.open) dialog.showModal();
    showTab(name);
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => showTab(tab.id.slice(4)));
    tab.addEventListener('keydown', event => {
      const next = {ArrowRight:(index + 1) % tabs.length, ArrowDown:(index + 1) % tabs.length,
        ArrowLeft:(index + tabs.length - 1) % tabs.length, ArrowUp:(index + tabs.length - 1) % tabs.length,
        Home:0, End:tabs.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    });
  }
  get('settings-toggle').addEventListener('click', () => open());
  dialog.addEventListener('close', () => {
    if (!dialog.open) {
      coverageRequest?.abort();
      stopProgressPolling();
      clearImport();
    }
  });
  dialog.addEventListener('cancel', event => { if (importing) event.preventDefault(); });

  function renderStorageLocations(storage) {
    const entries = get('storage-entries');
    entries.replaceChildren();
    for (const [key, label] of [['progress','Progress and study history'], ['courses','Course folders'],
      ['runtime','Temporary server files']]) {
      if (!storage[key]) continue;
      const row = el('div', undefined, 'row');
      const value = el('div');
      value.append(el('span', label, 'title'), el('code', storage[key], 'asset-path'));
      const openFolder = button('Open folder', event => whileOpening(event.currentTarget, async () => {
        get('data-error').textContent = '';
        try {
          await request('storage/' + key + '/open', {method:'POST'});
        } catch (error) {
          get('data-error').textContent = error.message;
        }
      }));
      openFolder.setAttribute('aria-label', 'Open folder for ' + label);
      row.append(value, openFolder);
      entries.append(row);
    }
  }

  function byteSize(bytes) {
    let amount = bytes;
    for (const unit of ['B', 'KiB', 'MiB', 'GiB', 'TiB']) {
      if (amount < 1024 || unit === 'TiB') return amount.toFixed(unit === 'B' ? 0 : 1) + ' ' + unit;
      amount /= 1024;
    }
  }

  function eta(seconds) {
    if (!Number.isFinite(seconds)) return 'Calculating…';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    return hours ? hours + 'h ' + minutes + 'm' : minutes + 'm ' + Math.floor(seconds % 60) + 's';
  }

  function downloadMeter(done, total, label) {
    const meter = el('progress', undefined, 'download-meter');
    meter.setAttribute('aria-label', label);
    if (total > 0) { meter.max = total; meter.value = done; }
    return meter;
  }

  function renderDownloadProgress(data) {
    const panel = get('download-progress');
    if (!data) {
      panel.replaceChildren(el('p', 'No downloads are running. Open MLP from the application shortcut or run the download script to get course materials.', 'download-empty'));
      return;
    }
    const phase = el('div', undefined, 'download-phase');
    const titles = {running:'In progress', completed:'Finished', failed:'Incomplete', incomplete:'Incomplete', interrupted:'Interrupted'};
    phase.append(el('strong', data.state === 'running' ? data.phase : titles[data.state] || 'Download status'),
      el('span', titles[data.state] || '', 'coverage-status ' + (data.state === 'completed' ? 'ready' : 'partial')));
    panel.replaceChildren(phase);
    if (data.state !== 'running') {
      panel.append(el('p', data.state === 'completed' ? 'The last download session finished. Check offline coverage below.' : 'Run the download script again to resume partial transfers.', 'download-empty'));
      return;
    }
    if (data.jobs > 0) {
      const batch = el('div', undefined, 'download-batch');
      batch.append(downloadMeter(data.finished, data.jobs, 'Download jobs completed'),
        el('small', `${data.finished} of ${data.jobs} jobs finished${data.failed ? ' · ' + data.failed + ' failed' : ''}`));
      panel.append(batch);
    }
    if (!data.transfers.length) panel.append(el('p', 'Preparing materials or checking existing files…', 'download-empty'));
    for (const transfer of data.transfers) {
      const row = el('div', undefined, 'download-transfer');
      const title = el('div', undefined, 'download-transfer-title');
      const total = transfer.total;
      title.append(el('strong', transfer.name), el('span', total ? Math.floor(100 * transfer.downloaded / total) + '%' : 'Downloading'));
      const metrics = el('div', undefined, 'download-metrics');
      metrics.append(el('span', byteSize(transfer.downloaded) + (total ? ' / ' + byteSize(total) : '')),
        el('span', transfer.speed === null ? 'Calculating speed…' : byteSize(transfer.speed) + '/s'),
        el('span', 'ETA ' + eta(transfer.eta)));
      row.append(title, downloadMeter(transfer.downloaded, total, transfer.name), metrics);
      panel.append(row);
    }
  }

  function stopProgressPolling() {
    clearTimeout(progressTimer);
    progressRequest?.abort();
  }

  async function loadDownloadProgress() {
    const controller = new AbortController();
    progressRequest = controller;
    try {
      const data = await request('download-progress', {signal:controller.signal});
      if (!controller.signal.aborted) renderDownloadProgress(data);
    } catch (error) {
      if (!controller.signal.aborted) get('download-progress').replaceChildren(el('p', error.message, 'download-empty'));
    } finally {
      if (!controller.signal.aborted && dialog.open && selected === 'data' && !stopped) {
        progressTimer = setTimeout(loadDownloadProgress, 1500);
      }
    }
  }

  async function loadCoverage() {
    coverageRequest?.abort();
    const controller = new AbortController();
    coverageRequest = controller;
    const list = get('course-coverage');
    const loading = el('p', 'Checking course coverage…', 'coverage-loading');
    loading.setAttribute('role', 'status');
    list.replaceChildren(loading);
    try {
      const coverage = await request('coverage', {signal:controller.signal});
      if (controller.signal.aborted) return;
      for (const course of coverage) {
        const row = el('div', undefined, 'setting-row coverage-row');
        const details = el('span');
        details.append(el('strong', programTitles[course.key]),
          el('small', course.videos + '/' + course.videoTarget + ' lectures · ' +
             course.notebooks + '/' + course.notebookTarget + ' notebooks'));
        row.append(details, el('span', course.ready ? 'Ready offline' : 'Materials missing',
                              'coverage-status ' + (course.ready ? 'ready' : 'partial')));
        list.append(row);
      }
      loading.remove();
      if (coverage.some(course => !course.ready)) {
        list.append(el('p', 'Reopen the guide after importing course materials to refresh the lecture catalog.', 'coverage-loading'));
      }
    } catch (error) {
      if (!controller.signal.aborted) loading.textContent = error.message;
    }
  }

  get('stop-server').addEventListener('click', async event => {
    const stop = event.currentTarget;
    stop.disabled = true;
    get('data-error').textContent = '';
    try {
      await save;
      await flushWrites();
      await request('shutdown', {method:'POST'});
      stopped = true;
      onStop();
      enabled(false);
      clearImport();
      coverageRequest?.abort();
      stopProgressPolling();
      get('server-state').textContent = 'Server stopped. Start MLP again from your terminal or launcher.';
      const loading = get('course-coverage').querySelector('.coverage-loading');
      if (loading) loading.textContent = 'Start the guide to check course coverage.';
      for (const control of get('storage-entries').querySelectorAll('button')) control.disabled = true;
    } catch (error) {
      get('data-error').textContent = error.message;
      stop.disabled = false;
    }
  });

  exportButton.addEventListener('click', async () => {
    exportButton.disabled = true;
    try {
      await save;
      await flushWrites();
      const backup = await request('backup');
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2) + '\n'], {type:'application/json'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'mlp-study-' + new Date().toISOString().slice(0, 10) + '.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      report('Study data exported.');
    } catch (error) {
      report(error.message, true);
    } finally {
      exportButton.disabled = !canSave;
    }
  });

  function clearImport() {
    fileSelection++;
    backupFile = undefined;
    preview.hidden = true;
    get('backup-file').value = '';
  }
  importButton.addEventListener('click', () => get('backup-file').click());
  get('backup-file').addEventListener('change', async event => {
    const file = event.target.files[0];
    clearImport();
    if (!file) return;
    const selection = fileSelection;
    if (file.size > 8 * 1024 * 1024) {
      report('Choose an MLP backup smaller than 8 MB.', true);
      return;
    }
    try {
      const source = await file.text();
      const data = JSON.parse(source);
      if (data?.format !== 'mlp-study-backup' || data?.version !== 1 || !Array.isArray(data.completed)) {
        throw new Error('Invalid backup');
      }
      if (!dialog.open || stopped || selection !== fileSelection) return;
      backupFile = source;
      get('import-filename').textContent = file.name + ' · ' + data.completed.length.toLocaleString() + ' saved completions';
      preview.hidden = false;
      report('');
      confirmImport.focus();
    } catch {
      if (selection === fileSelection) report('Choose a valid MLP JSON backup.', true);
    }
  });
  get('cancel-import').addEventListener('click', () => { clearImport(); importButton.focus(); });
  confirmImport.addEventListener('click', async () => {
    if (!backupFile || importing) return;
    importing = true;
    const source = backupFile;
    // Keep the dialog stable during the database transaction and refresh.
    dialog.querySelector('.settings-layout').inert = true;
    get('settings-close').disabled = true;
    report('Importing study data…');
    try {
      await save;
      await flushWrites(true);
      await request('backup', {method:'POST', headers:{'Content-Type':'application/json'}, body:source});
      finishImport(true);
    } catch (error) {
      finishImport(false);
      report(error.message, true);
      importing = false;
      dialog.querySelector('.settings-layout').inert = false;
      get('settings-close').disabled = false;
      confirmImport.focus();
    }
  });

  enabled(false);
  return {open, setStudySetting, initialize(resume, storage, available) {
    renderStorageLocations(storage);
    const settings = resume.themeSettings;
    if (settings) {
      get('ambient').checked = settings.ambient;
      get('volume').value = settings.volume;
      get('volume').dispatchEvent(new Event('input'));
      get('chimes').checked = settings.chimes;
      universe?.restoreMotion(settings.motion);
    }
    for (const input of studyControls) applyStudySetting(input.id, Boolean(resume.studySettings?.[input.id]));
    applyTheme(resume.theme);
    enabled(available);
  }};
}
