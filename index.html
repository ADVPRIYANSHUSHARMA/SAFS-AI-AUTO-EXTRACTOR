(() => {
  "use strict";

  const main = document.querySelector("main");
  if (!main) {
    alert("Page par <main> section nahi mila.");
    return;
  }

  // Replace the old dashboard with a simple gas-status checker.
  main.innerHTML = `
    <section class="panel">
      <h1>SAFS AI - Gas Registration Checker</h1>
      <p>Apni verified Master CSV file load karein.</p>

      <label>Master CSV file
        <input id="masterFile" type="file" accept=".csv">
      </label>

      <p id="masterMessage">Abhi Master CSV load nahi hui.</p>
    </section>

    <section class="panel" style="margin-top:18px">
      <h2>Mobile numbers check karein</h2>

      <textarea id="searchNumbers"
        placeholder="Har line mein ek mobile number&#10;9876543210&#10;9123456780"></textarea>

      <label>Numbers ki CSV / TXT file (optional)
        <input id="numbersFile" type="file" accept=".csv,.txt">
      </label>

      <div class="actions">
        <button id="checkBtn">Check Gas Status</button>
        <button id="clearBtn" class="secondary">Clear</button>
        <button id="exportBtn" class="secondary">Export Results CSV</button>
        <button id="sampleBtn" class="secondary">Download Sample CSV</button>
      </div>

      <p id="message" class="hint">
        Pehle Master CSV load karein.
      </p>
    </section>

    <section class="panel" style="margin-top:18px">
      <h2>Results</h2>
      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Mobile Number</th>
              <th>Gas Registration Status</th>
            </tr>
          </thead>
          <tbody id="resultRows">
            <tr>
              <td colspan="2">Abhi koi result nahi hai.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `;

  const $ = id => document.getElementById(id);

  let master = new Map();
  let results = [];

  // Safe text for displaying values in HTML.
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  // Read CSV while supporting commas inside quoted fields.
  function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    text = text.replace(/^\uFEFF/, "");

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];

      if (ch === '"') {
        if (quoted && text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = !quoted;
        }
      } else if (ch === "," && !quoted) {
        row.push(cell.trim());
        cell = "";
      } else if ((ch === "\n" || ch === "\r") && !quoted) {
        if (ch === "\r" && text[i + 1] === "\n") i++;

        row.push(cell.trim());
        cell = "";

        if (row.some(v => v !== "")) rows.push(row);
        row = [];
      } else {
        cell += ch;
      }
    }

    row.push(cell.trim());
    if (row.some(v => v !== "")) rows.push(row);

    return rows;
  }

  function normalizeMobile(value) {
    const digits = String(value ?? "").replace(/\D/g, "");
    return digits.length >= 10 ? digits.slice(-10) : "";
  }

  function normalizeStatus(value) {
    const s = String(value ?? "")
      .trim()
      .toLowerCase()
      .replace(/[_-]/g, " ");

    if (
      s === "registered" ||
      s === "yes" ||
      s === "active" ||
      s === "1"
    ) {
      return "Registered";
    }

    if (
      s === "not registered" ||
      s === "unregistered" ||
      s === "no" ||
      s === "inactive" ||
      s === "0"
    ) {
      return "Not Registered";
    }

    return "Not Verified";
  }

  function findColumn(headers, choices) {
    return headers.findIndex(header =>
      choices.includes(
        header.trim().toLowerCase().replace(/\s+/g, "")
      )
    );
  }

  $("masterFile").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const rows = parseCSV(await file.text());

      if (rows.length < 2) {
        throw new Error("CSV mein header aur records hone chahiye.");
      }

      const headers = rows[0].map(h =>
        h.trim().toLowerCase().replace(/\s+/g, "")
      );

      const mobileIndex = findColumn(headers, [
        "mobile", "phone", "mobilenumber", "phonenumber"
      ]);

      const statusIndex = findColumn(headers, [
        "gasstatus", "registrationstatus", "status",
        "gasregistration", "registered"
      ]);

      if (mobileIndex < 0 || statusIndex < 0) {
        throw new Error(
          "CSV mein mobile aur gasStatus columns zaroor hone chahiye."
        );
      }

      const newMaster = new Map();

      for (const row of rows.slice(1)) {
        const mobile = normalizeMobile(row[mobileIndex]);
        if (!mobile) continue;

        const status = normalizeStatus(row[statusIndex]);

        if (!newMaster.has(mobile)) {
          newMaster.set(mobile, status);
        } else if (newMaster.get(mobile) !== status) {
          // Conflicting duplicate records are not reliable.
          newMaster.set(mobile, "Not Verified");
        }
      }

      master = newMaster;
      $("masterMessage").textContent =
        `Master CSV loaded: ${master.size} mobile records.`;

      $("message").textContent =
        "Ab mobile numbers daalkar Check Gas Status dabayein.";
    } catch (error) {
      master = new Map();
      $("masterMessage").textContent = error.message;
    }
  });

  $("numbersFile").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;

    $("searchNumbers").value = await file.text();
    $("message").textContent = "Numbers file load ho gayi.";
  });

  $("checkBtn").addEventListener("click", () => {
    if (master.size === 0) {
      $("message").textContent =
        "Pehle verified Master CSV file load karein.";
      return;
    }

    const raw = $("searchNumbers").value;
    const candidates = raw.match(/\d{10,13}/g) || [];

    const numbers = candidates
      .map(normalizeMobile)
      .filter(Boolean);

    if (numbers.length === 0) {
      $("message").textContent =
        "Search box mein valid mobile numbers daalein.";
      return;
    }

    results = numbers.map(mobile => ({
      mobile,
      status: master.has(mobile)
        ? master.get(mobile)
        : "Not Verified"
    }));

    renderResults();

    const registered = results.filter(
      r => r.status === "Registered"
    ).length;

    const notRegistered = results.filter(
      r => r.status === "Not Registered"
    ).length;

    const notVerified = results.filter(
      r => r.status === "Not Verified"
    ).length;

    $("message").textContent =
      `${results.length} checked · ` +
      `${registered} Registered · ` +
      `${notRegistered} Not Registered · ` +
      `${notVerified} Not Verified`;
  });

  function renderResults() {
    $("resultRows").innerHTML = results.map(r => `
      <tr>
        <td>${escapeHtml(r.mobile)}</td>
        <td>${escapeHtml(r.status)}</td>
      </tr>
    `).join("");
  }

  $("clearBtn").addEventListener("click", () => {
    $("searchNumbers").value = "";
    results = [];
    $("resultRows").innerHTML =
      '<tr><td colspan="2">Results clear kar diye.</td></tr>';
    $("message").textContent = "Naye numbers daal sakte hain.";
  });

  $("exportBtn").addEventListener("click", () => {
    if (results.length === 0) {
      $("message").textContent = "Export karne ke liye result nahi hai.";
      return;
    }

    const csv = [
      "mobile,gasStatus",
      ...results.map(r => `${r.mobile},${r.status}`)
    ].join("\r\n");

    downloadFile("gas-registration-results.csv", csv);
  });

  $("sampleBtn").addEventListener("click", () => {
    const sample =
      "mobile,gasStatus\r\n" +
      "9876543210,Registered\r\n" +
      "9123456780,Not Registered\r\n" +
      "9988776655,Not Verified\r\n";

    downloadFile("gas-status-sample.csv", sample);
  });

  function downloadFile(filename, content) {
    const blob = new Blob([content], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  }
})();
