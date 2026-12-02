<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bentonite FOB &amp; UAE DDP Price Estimator (All 35 Editable)</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <style>
    body {
      background-color: #f8f9fa;
      color: #212529;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }
    .page-header {
      background-color: #ffffff;
      border-bottom: 1px solid #dee2e6;
    }
    .panel-card {
      background-color: #ffffff;
      border: 1px solid #dee2e6;
      border-radius: 0.5rem;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
    }
    .table thead th {
      white-space: nowrap;
      font-size: 0.80rem;
    }
    .table tbody td {
      font-size: 0.82rem;
      vertical-align: middle;
    }
    .hist-col {
      background-color: #f8f9fa !important;
    }
    .curr-col {
      background-color: #eef6ff !important;
    }
    .proj-col {
      background-color: #f4fbf7 !important;
    }
    .price-fob {
      font-weight: 600;
      color: #0d6efd;
    }
    .price-ddp {
      font-weight: 700;
      color: #198754;
    }
    .sub-aed {
      display: block;
      font-size: 0.72rem;
      color: #6c757d;
    }
    .fob-inline-input {
      width: 95px;
      font-weight: 700;
      color: #0d6efd;
      border: 1px solid #b6d4fe;
      background-color: #ffffff;
    }
  </style>
</head>
<body>

  <!-- Header -->
  <header class="page-header py-3 mb-4">
    <div class="container-fluid px-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
      <div>
        <h4 class="mb-0 fw-bold">Bentonite FOB &amp; UAE Emirate DDP Estimator (2024–2029)</h4>
        <small class="text-muted">Edit any of the 35 individual 2026 FOB prices directly in the blue column to recalculate its 6-year curve</small>
      </div>
      <div class="d-flex gap-2">
        <button id="resetBtn" class="btn btn-outline-secondary btn-sm">Reset All 35 Prices</button>
        <button id="exportCsvBtn" class="btn btn-dark btn-sm">Export 2024–2029 CSV</button>
      </div>
    </div>
  </header>

  <main class="container-fluid px-4 pb-5">
    <div class="row g-4">

      <!-- Left Controls: Logistics & Trend Parameters -->
      <div class="col-lg-3">
        <div class="panel-card p-3 sticky-top" style="top: 1rem;">
          <h6 class="fw-bold mb-3 border-bottom pb-2">1. Logistics &amp; Emirate Settings</h6>

          <div class="mb-3">
            <label for="emirateSelect" class="form-label small fw-semibold mb-1">
              Target UAE Emirate (DDP Delivery)
            </label>
            <select id="emirateSelect" class="form-select form-select-sm">
              <option value="Dubai" selected>Dubai (Jebel Ali / DIP / Al Quoz)</option>
              <option value="Sharjah">Sharjah (Port Khalid / Hamriyah / Sajaa)</option>
              <option value="Ajman">Ajman (Industrial Zone)</option>
              <option value="Abu Dhabi">Abu Dhabi (Khalifa Port / ICAD / Mussafah)</option>
              <option value="Ras Al Khaimah">Ras Al Khaimah (Saqr Port / Industrial)</option>
              <option value="Fujairah">Fujairah (Port of Fujairah / East Coast)</option>
              <option value="Umm Al Quwain">Umm Al Quwain (Industrial Area)</option>
            </select>
          </div>

          <div class="mb-3">
            <label for="freight2026Input" class="form-label small fw-semibold mb-1">
              2026 20ft FCL Freight India &rarr; UAE ($)
            </label>
            <input type="number" id="freight2026Input" class="form-control form-control-sm" value="750" min="100" step="10" />
          </div>

          <div class="mb-3">
            <label for="payloadInput" class="form-label small fw-semibold mb-1">
              Container Payload (MT / 20ft)
            </label>
            <input type="number" id="payloadInput" class="form-control form-control-sm" value="27" min="15" max="30" step="0.5" />
          </div>

          <h6 class="fw-bold mt-4 mb-3 border-bottom pb-2">2. Multi-Year Trend &amp; FX</h6>

          <div class="mb-3">
            <label for="annualRateInput" class="form-label small fw-semibold mb-1">
              Annual Escalation / Trend Rate (%)
            </label>
            <input type="number" id="annualRateInput" class="form-control form-control-sm" value="5" min="0" max="50" step="0.5" />
            <div class="form-text">Back-estimates 2024–2025 &amp; compounds 2027–2029.</div>
          </div>

          <div class="mb-3">
            <label for="aedRateInput" class="form-label small fw-semibold mb-1">
              USD to AED Peg Rate
            </label>
            <input type="number" id="aedRateInput" class="form-control form-control-sm" value="3.6725" step="0.0001" />
          </div>

          <div class="alert alert-light border small text-muted mb-0">
            <strong>Tip:</strong> Type your exact supplier FOB quote into any product's <strong>2026 Base FOB</strong> box in the table—that row will automatically update across all 6 years.
          </div>
        </div>
      </div>

      <!-- Right Table: All 35 Products Individually Editable -->
      <div class="col-lg-9">
        <div class="panel-card p-3">
          <div class="d-flex flex-wrap justify-content-between align-items-center mb-2 pb-2 border-bottom gap-2">
            <div>
              <h6 class="mb-0 fw-bold" id="tableTitle">2024–2029 Bentonite Price Estimator: Dubai</h6>
              <small class="text-muted">Grey = Est. Historical (2024–2025) | Blue = Editable 2026 Base | Green = Forecast (2027–2029)</small>
            </div>
            <span class="badge bg-light text-dark border" id="summaryBadge">Freight: $27.78/MT + Local: $28.00/MT</span>
          </div>

          <div class="table-responsive">
            <table class="table table-hover table-bordered align-middle mb-0" id="estimatorTable">
              <thead class="table-dark">
                <tr>
                  <th>#</th>
                  <th>Specialized Composite Output</th>
                  <th>2024<br><small class="fw-normal">Est. Past</small></th>
                  <th>2025<br><small class="fw-normal">Est. Past</small></th>
                  <th class="bg-primary">2026 Base FOB ($/MT)<br><small class="fw-normal">Editable + DDP</small></th>
                  <th>2027<br><small class="fw-normal">Forecast</small></th>
                  <th>2028<br><small class="fw-normal">Forecast</small></th>
                  <th>2029<br><small class="fw-normal">Forecast</small></th>
                </tr>
              </thead>
              <tbody id="estimatorTbody"></tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  </main>

  <script>
    const YEARS = [2024, 2025, 2026, 2027, 2028, 2029];
    const BASE_YEAR = 2026;

    // Default 2026 FOB ($/MT) for each of the 35 products individually
    const DEFAULT_PRODUCTS = [
      { id: 1, name: "Sodium-Activated High-Swelling Bentonite", fob2026: 80, hub: "Sharjah, Dubai, Abu Dhabi" },
      { id: 2, name: "API 13A High-Yield Oilfield Drilling Mud", fob2026: 102, hub: "Abu Dhabi" },
      { id: 3, name: "Horizontal Directional Drilling (HDD) Fluid", fob2026: 175, hub: "Dubai, Abu Dhabi" },
      { id: 4, name: "Saltwater & Offshore Marine Drilling Gel", fob2026: 200, hub: "Abu Dhabi, Dubai, RAK" },
      { id: 5, name: "Premixed Automotive Foundry Green-Sand Binder", fob2026: 105, hub: "Sharjah, Dubai, RAK" },
      { id: 6, name: "High-Green-Strength Casting Mold Composite", fob2026: 132, hub: "Sharjah, Abu Dhabi, RAK" },
      { id: 7, name: "Iron Ore Pelletizing Binder Composite", fob2026: 72, hub: "Abu Dhabi" },
      { id: 8, name: "Diaphragm Wall & Slurry Trenching Stabilizer", fob2026: 155, hub: "Dubai, Abu Dhabi, Fujairah" },
      { id: 9, name: "Ultra-Fast Clumping Pet Cat Litter Granules", fob2026: 160, hub: "Dubai, Sharjah, Ajman" },
      { id: 10, name: "Odor-Lock Multi-Cat Hygienic Litter Composite", fob2026: 210, hub: "Dubai, Abu Dhabi" },
      { id: 11, name: "Hybrid MoistureControl Clumping Litter", fob2026: 260, hub: "Dubai, Sharjah" },
      { id: 12, name: "Geosynthetic Clay Liner (GCL) Waterproofing Mat", fob2026: 600, hub: "Abu Dhabi, Dubai, Fujairah, RAK" },
      { id: 13, name: "Self-Healing Hydrophilic Waterstop Strips", fob2026: 1200, hub: "Dubai, Abu Dhabi" },
      { id: 14, name: "Borehole & Water-Well Grouting Pellets", fob2026: 118, hub: "Abu Dhabi (Al Ain), RAK, Fujairah" },
      { id: 15, name: "Plastic Concrete Cutoff-Wall Grout Mix", fob2026: 98, hub: "Fujairah, RAK, Sharjah" },
      { id: 16, name: "Organophilic Clay (Organoclay) Rheology Additive", fob2026: 1875, hub: "Sharjah, Dubai, Ajman, UAQ" },
      { id: 17, name: "Oil-Based Drilling Mud Viscosifier", fob2026: 1725, hub: "Abu Dhabi" },
      { id: 18, name: "Acid-Activated Bleaching Earth", fob2026: 325, hub: "Dubai, Sharjah, Abu Dhabi" },
      { id: 19, name: "Biodiesel & Waste Lubricant Purification Clay", fob2026: 385, hub: "Dubai, Sharjah, Fujairah" },
      { id: 20, name: "Mycotoxin Binder Animal Feed Additive", fob2026: 330, hub: "Abu Dhabi (Al Ain), RAK, Fujairah" },
      { id: 21, name: "Animal Feed Pellet Binder & Nutrient Carrier", fob2026: 138, hub: "Abu Dhabi, UAQ" },
      { id: 22, name: "Sandy Soil WaterRetention & Fertilizer Carrier", fob2026: 172, hub: "Abu Dhabi (Al Ain/Liwa), Dubai, RAK" },
      { id: 23, name: "Water-Degradable Bentonite Sulfur Pastilles", fob2026: 270, hub: "Abu Dhabi, Dubai" },
      { id: 24, name: "Agrochemical Pesticide & Herbicide Carrier", fob2026: 162, hub: "Dubai, Sharjah, RAK" },
      { id: 25, name: "Wine, Beer & Fruit Juice Clarifying Fining Agent", fob2026: 665, hub: "Dubai, Abu Dhabi, Sharjah" },
      { id: 26, name: "Pharmaceutical Tablet Disintegrant & Suspension Base", fob2026: 1800, hub: "RAK, Dubai, Abu Dhabi" },
      { id: 27, name: "Detox Facial Mask & Skincare Mud Base", fob2026: 1000, hub: "Dubai, Sharjah, Ajman" },
      { id: 28, name: "Ceramic Glaze & Porcelain Body Plasticizer", fob2026: 185, hub: "RAK, Fujairah" },
      { id: 29, name: "Paper Mill PitchControl & Retention Aid", fob2026: 210, hub: "Abu Dhabi, Dubai, Sharjah" },
      { id: 30, name: "Industrial Wastewater HeavyMetal Flocculant", fob2026: 235, hub: "Sharjah, Ajman, Abu Dhabi, RAK" },
      { id: 31, name: "Fire-Retardant Acoustic Plaster & Drywall Compound", fob2026: 182, hub: "Dubai, Abu Dhabi, RAK" },
      { id: 32, name: "Earthing & Grounding Backfill Compound (GEM)", fob2026: 230, hub: "Abu Dhabi, Dubai, Northern Emirates" },
      { id: 33, name: "Container-Grade Clay Desiccant Moisture Packets", fob2026: 750, hub: "Dubai, Abu Dhabi, Sharjah" },
      { id: 34, name: "Refractory Brick & Kiln Mortar Binder", fob2026: 145, hub: "RAK, Fujairah, Abu Dhabi, Sharjah" },
      { id: 35, name: "Hydrocarbon & Chemical Spill Absorbent Granules", fob2026: 250, hub: "Fujairah, Abu Dhabi, Dubai, Sharjah" }
    ];

    // Live mutable state for all 35 products
    let productsState = DEFAULT_PRODUCTS.map((p) => ({ ...p }));

    const EMIRATE_LOCAL_COST_2026 = {
      "Dubai": 28,
      "Sharjah": 33,
      "Ajman": 35,
      "Abu Dhabi": 42,
      "Ras Al Khaimah": 45,
      "Fujairah": 48,
      "Umm Al Quwain": 38
    };

    function fmtUsd(val) {
      return "$" + val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function fmtAed(val, rate) {
      return "AED " + (val * rate).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    }

    function getParams() {
      const freight2026 = parseFloat(document.getElementById("freight2026Input").value) || 750;
      const payloadMt = parseFloat(document.getElementById("payloadInput").value) || 27;
      const emirate = document.getElementById("emirateSelect").value;
      const rate = (parseFloat(document.getElementById("annualRateInput").value) || 0) / 100;
      const aedRate = parseFloat(document.getElementById("aedRateInput").value) || 3.6725;
      const freightPerMt2026 = freight2026 / payloadMt;
      const localCost2026 = EMIRATE_LOCAL_COST_2026[emirate] || 30;
      return { emirate, rate, aedRate, freightPerMt2026, localCost2026 };
    }

    function buildYearCellHtml(prod, year, params) {
      const yearDelta = year - BASE_YEAR;
      const factor = Math.pow(1 + params.rate, yearDelta);
      const fob = prod.fob2026 * factor;
      const ddp = fob + (params.freightPerMt2026 + params.localCost2026) * factor;

      if (year === BASE_YEAR) {
        return `
          <div class="input-group input-group-sm mb-1" style="width: 115px;">
            <span class="input-group-text px-1">$</span>
            <input type="number" class="form-control form-control-sm fob-inline-input px-1"
                   data-prod-id="${prod.id}" value="${prod.fob2026}" min="1" step="1" />
          </div>
          <span class="price-ddp">DDP: ${fmtUsd(ddp)}</span>
          <span class="sub-aed">${fmtAed(ddp, params.aedRate)}</span>
        `;
      }

      return `
        <span class="price-fob">FOB: ${fmtUsd(fob)}</span><br>
        <span class="price-ddp">DDP: ${fmtUsd(ddp)}</span>
        <span class="sub-aed">${fmtAed(ddp, params.aedRate)}</span>
      `;
    }

    function renderFullTable() {
      const params = getParams();

      document.getElementById("tableTitle").textContent =
        `2024–2029 Bentonite Price Estimator: ${params.emirate} (FOB India & DDP ${params.emirate})`;

      document.getElementById("summaryBadge").textContent =
        `2026 Freight: ${fmtUsd(params.freightPerMt2026)}/MT + ${params.emirate} Local: ${fmtUsd(params.localCost2026)}/MT (${(params.rate * 100).toFixed(1)}%/yr)`;

      const tbody = document.getElementById("estimatorTbody");
      tbody.innerHTML = "";

      productsState.forEach((prod) => {
        const tr = document.createElement("tr");
        tr.setAttribute("data-row-id", prod.id);

        const yearTds = YEARS.map((y) => {
          const cls = y < BASE_YEAR ? "hist-col" : y === BASE_YEAR ? "curr-col" : "proj-col";
          return `<td class="${cls}" data-year="${y}">${buildYearCellHtml(prod, y, params)}</td>`;
        }).join("");

        tr.innerHTML = `
          <td><strong>${prod.id}</strong></td>
          <td>
            <strong>${prod.name}</strong><br>
            <small class="text-muted">Hubs: ${prod.hub}</small>
          </td>
          ${yearTds}
        `;
        tbody.appendChild(tr);
      });
    }

    // Update only the single edited row without losing input focus
    function updateSingleRow(prodId) {
      const prod = productsState.find((p) => p.id === prodId);
      if (!prod) return;
      const params = getParams();
      const tr = document.querySelector(`tr[data-row-id="${prodId}"]`);
      if (!tr) return;

      YEARS.forEach((y) => {
        const td = tr.querySelector(`td[data-year="${y}"]`);
        if (!td) return;
        if (y === BASE_YEAR) {
          // Only update DDP & AED text inside 2026 cell so input keeps cursor position
          const ddp = prod.fob2026 + params.freightPerMt2026 + params.localCost2026;
          td.querySelector(".price-ddp").textContent = `DDP: ${fmtUsd(ddp)}`;
          td.querySelector(".sub-aed").textContent = fmtAed(ddp, params.aedRate);
        } else {
          td.innerHTML = buildYearCellHtml(prod, y, params);
        }
      });
    }

    function exportCsv() {
      const params = getParams();
      const header = [
        "#",
        "Product",
        "Key UAE Hub",
        "Target Emirate",
        ...YEARS.flatMap((y) => [`${y} FOB (USD)`, `${y} DDP (USD)`, `${y} DDP (AED)`])
      ];

      const rows = [header];
      productsState.forEach((prod) => {
        const row = [prod.id, prod.name, prod.hub, params.emirate];
        YEARS.forEach((y) => {
          const factor = Math.pow(1 + params.rate, y - BASE_YEAR);
          const fob = prod.fob2026 * factor;
          const ddp = fob + (params.freightPerMt2026 + params.localCost2026) * factor;
          row.push(fob.toFixed(2), ddp.toFixed(2), (ddp * params.aedRate).toFixed(0));
        });
        rows.push(row);
      });

      const content = rows
        .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
        .join("\n");

      const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.setAttribute("download", `bentonite_35_products_2024_2029_${params.emirate.replace(/\s+/g, "_")}.csv`);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    // Event delegation for inline 2026 FOB inputs
    document.getElementById("estimatorTbody").addEventListener("input", (e) => {
      if (e.target.classList.contains("fob-inline-input")) {
        const prodId = parseInt(e.target.getAttribute("data-prod-id"), 10);
        const newVal = parseFloat(e.target.value) || 0;
        const prod = productsState.find((p) => p.id === prodId);
        if (prod) {
          prod.fob2026 = newVal;
          updateSingleRow(prodId);
        }
      }
    });

    // Global logistics / trend inputs
    ["emirateSelect", "freight2026Input", "payloadInput", "annualRateInput", "aedRateInput"]
      .forEach((id) => document.getElementById(id).addEventListener("input", renderFullTable));

    document.getElementById("resetBtn").addEventListener("click", () => {
      productsState = DEFAULT_PRODUCTS.map((p) => ({ ...p }));
      document.getElementById("emirateSelect").value = "Dubai";
      document.getElementById("freight2026Input").value = "750";
      document.getElementById("payloadInput").value = "27";
      document.getElementById("annualRateInput").value = "5";
      document.getElementById("aedRateInput").value = "3.6725";
      renderFullTable();
    });

    document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);

    // Initial render
    renderFullTable();
  </script>
</body>
</html>