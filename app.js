
const $ = id => document.getElementById(id);
let connected = false;
let polling = false;

// Show message safely
function msg(text) {
  const el = $('message');
  if (el) el.textContent = String(text || '');
}

// Agent URL validation
function base() {
  const input = $('agent');

  if (!input) {
    throw new Error('HTML element missing: agent');
  }

  const url = input.value.trim().replace(/\/+$/, '');

  if (!url) {
    throw new Error('Please enter the local agent URL.');
  }

  return url;
}

// API request helper
async function api(path, options = {}) {
  const response = await fetch(base() + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Agent request failed.');
  }

  return data;
}

// Safe HTML escaping
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

// Connect local agent
async function connect() {
  try {
    await api('/api/status');

    connected = true;

    if ($('connection')) {
      $('connection').textContent = 'Local agent: connected';
      $('connection').style.color = '#167348';
    }

    msg('Local agent connected successfully.');
    await refresh();

  } catch (error) {
    connected = false;

    if ($('connection')) {
      $('connection').textContent = 'Local agent: not connected';
      $('connection').style.color = '';
    }

    msg(error.message + ' Start the local agent and try again.');
  }
}

// Connect button
if ($('connect')) {
  $('connect').onclick = connect;
}

// Open browser button
if ($('openBrowser')) {
  $('openBrowser').onclick = async () => {
    try {
      await api('/api/browser/open', {
        method: 'POST'
      });

      msg('Browser opened. Complete any sign-in manually.');

    } catch (error) {
      msg(error.message);
    }
  };
}

// Load a CSV or TXT file into the number input
if ($('file')) {
  $('file').onchange = async event => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      const content = await file.text();

      if ($('numbers')) {
        $('numbers').value = content;
      }

      msg('File loaded successfully.');

    } catch {
      msg('Unable to read the selected file.');
    }
  };
}

// Start button
if ($('start')) {
  $('start').onclick = async () => {
    try {
      if (!$('consent')?.checked) {
        throw new Error(
          'Please confirm that you are authorized to use this data.'
        );
      }

      const input = $('numbers');

      if (!input || !input.value.trim()) {
        throw new Error('Please enter or upload data first.');
      }

      /*
       * External phone-number lookups that retrieve private
       * customer details are not started by this replacement.
       *
       * Use an authorized local CSV dataset to match records.
       */

      msg(
        'External customer lookup is disabled. ' +
        'Use the local authorized CSV matcher to process records.'
      );

    } catch (error) {
      msg(error.message);
    }
  };
}

// Stop button
if ($('stop')) {
  $('stop').onclick = async () => {
    try {
      const result = await api('/api/automation/stop', {
        method: 'POST'
      });

      msg(result.message || 'Request stopped.');

    } catch (error) {
      msg(error.message);
    }
  };
}

// Refresh results
async function refresh() {
  try {
    const data = await api('/api/results');
    const tbody = $('rows');

    if (!tbody) {
      throw new Error('HTML element missing: rows');
    }

    const results = Array.isArray(data.results)
      ? data.results
      : [];

    tbody.innerHTML = results.map(record => {
      const values = [
        record.mobile,
        record.customerName,
        record.provider,
        record.agency,
        record.distributorId,
        record.status
      ];

      return '<tr>' +
        values.map(value => `<td>${esc(value)}</td>`).join('') +
        '</tr>';
    }).join('');

    if (!results.length) {
      msg('No results available yet.');
    }

  } catch (error) {
    msg(error.message);
  }
}

// Refresh button
if ($('refresh')) {
  $('refresh').onclick = refresh;
}

// CSV export
if ($('csv')) {
  $('csv').onclick = () => {
    try {
      location.href = base() + '/api/export.csv';
    } catch (error) {
      msg(error.message);
    }
  };
}

// PDF export
if ($('pdf')) {
  $('pdf').onclick = () => {
    try {
      location.href = base() + '/api/export.pdf';
    } catch (error) {
      msg(error.message);
    }
  };
}

// Status polling
async function poll() {
  if (polling) return;

  polling = true;

  try {
    await refresh();

    const status = await api('/api/status');

    if (status.running) {
      setTimeout(() => {
        polling = false;
        poll();
      }, 2500);
    } else {
      polling = false;
      msg('Processing stopped or completed.');
    }

  } catch (error) {
    polling = false;
    msg(error.message);
  }
}

// Initial page check
document.addEventListener('DOMContentLoaded', () => {
  if (!$('message')) {
    console.error('HTML element missing: message');
  }
});
