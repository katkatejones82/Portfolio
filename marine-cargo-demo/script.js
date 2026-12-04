// ============================================================
// MarineCargo.Insight — Complete Country Database
// Freedom of Services vs Local Placement Requirements
// Last Updated: Nov 2026 | For reference only — confirm with local regulator
// ============================================================

const countryData = [
    // ========== EUROPE ==========
    { 
        country: "European Union (EU)", 
        region: "Europe", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Freedom of Services applies** — Any EU/EEA-licensed insurer can provide cross-border cover throughout the single market without local establishment. No mandatory local placement for marine cargo. Exports always freely insurable abroad. Imports may be placed cross-border under Solvency II passporting rights.", 
        confidence: "High"
    },
    { 
        country: "United Kingdom", 
        region: "Europe", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Freedom of Services** — UK insurers may write cross-border marine cargo risks into the UK; no local placement requirement. Non-UK insurers may also provide cover subject to their own home-state regulation. Exports freely insurable anywhere. Imports — no legal requirement to use UK carrier. Note: UK passporting into EU ceased post-Brexit; separate authorisation needed for EU risks.", 
        confidence: "High"
    },
    { 
        country: "Norway / Iceland / Liechtenstein (EEA)", 
        region: "Europe", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **EEA Freedom of Services** — Same single-market passporting rules as EU members under Solvency II. Marine cargo freely cross-border insurable; no local placement mandate.", 
        confidence: "High"
    },
    { 
        country: "Switzerland", 
        region: "Europe", 
        status: "restricted", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "⚠️ **No automatic cross-border Freedom of Services** — Foreign insurers may write marine cargo but generally require establishment or specific authorisation. Exports: freely placed. Imports: technically may be placed with non-Swiss carriers but local presence is strongly preferred and market practice leans heavily toward Swiss policies.", 
        confidence: "Medium-High"
    },
    { 
        country: "Russia", 
        region: "Europe / Asia", 
        status: "restricted", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "⚠️ **Restricted — localisation requirements apply.** Marine cargo imports into Russia generally require a Russian-licensed insurer. Exports: historically more liberal but sanctions and special economic measures may restrict or prohibit foreign placement. Non-admitted insurance rules are complex and subject to frequent change; confirm current position and check sanctions lists before placement.", 
        confidence: "Medium"
    },
    { 
        country: "Turkey", 
        region: "Europe / Asia", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for imports** — CIF imports into Turkey must be insured with a Turkish-licensed insurer. Exports: freely placed with foreign carriers. Transit: goods passing through Turkey not destined for local consumption are generally exempt but evidence of external cover is advisable.", 
        confidence: "High"
    },

    // ========== ASIA & OCEANIA ==========
    { 
        country: "Australia", 
        region: "Oceania", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Open market — no local requirement.** Foreign insurers may provide marine cargo cover on a cross-border basis; no compulsory local placement law. Imports, exports and transit all freely insurable. Proof of valid cover may be requested by authorities but origin of policy is not restricted.", 
        confidence: "High"
    },
    { 
        country: "China", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Restricted — certain classes require local insurer.** Imports: Cargo insured for mainland entry generally requires a China-licensed insurer for specific regulated categories (especially compulsory insurance classes). Exports: freely placed with foreign carriers. GATS commitments for marine, aviation and transit (MAT) insurance are partially open but implementation varies in practice.", 
        confidence: "Medium-High"
    },
    { 
        country: "Hong Kong SAR", 
        region: "Asia", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Fully open market.** No local placement requirement. Both authorised and non-authorised insurers may write marine cargo business — the latter subject to notification and tax obligations. Freedom of Services effectively applies without restriction.", 
        confidence: "High"
    },
    { 
        country: "India", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import", "Transit"], 
        notes: "⚠️ **General insurance may be written cross-border but local presence preferred.** Legally foreign insurers can provide marine cargo cover on a cross-border basis, but in practice importers are often directed toward locally admitted carriers — particularly for customs and bank acceptance purposes. Letters of Credit frequently require an Indian-issued policy regardless of legal position.", 
        confidence: "Medium"
    },
    { 
        country: "Indonesia", 
        region: "Asia", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Imports must be insured with local licensed provider.** Indonesian law requires all imported cargo to be insured by an insurer domiciled and licensed in Indonesia. Exports and transit goods passing through Indonesia are not subject to the requirement and may be placed freely with foreign insurers.", 
        confidence: "High"
    },
    { 
        country: "Japan", 
        region: "Asia", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Open market — no legal restriction on foreign insurers.** Cross-border Freedom of Services is permitted for marine cargo insurance. A foreign insurer may write Japanese import risks without local establishment. Market practice: local broker assistance is often recommended for clarity on wording and claims handling processes.", 
        confidence: "High"
    },
    { 
        country: "Malaysia", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **CIF coverage allowed until point of entry only.** Foreign insurance is permitted for CIF shipments up to the Malaysian border or point of entry. Once within Malaysia, subsequent inland transit or domestic cover generally requires a locally licensed insurer. Exports freely placed abroad.", 
        confidence: "Medium-High"
    },
    { 
        country: "Philippines", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Preference for local insurer; exceptions exist.** The Insurance Code generally encourages use of Philippine-licensed insurers. Foreign non-admitted insurance is permitted only where the risk cannot be placed locally — a declaration of unavailability must be filed. Exports may be freely placed abroad.", 
        confidence: "Medium-High"
    },
    { 
        country: "Singapore", 
        region: "Asia", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Fully open market — regional hub.** No local placement requirement. Both direct and reinsurance markets are liberalised. A Singapore-issued policy typically covers goods regardless of route throughout the region. Marine insurance is explicitly outside admitted-insurance restrictions.", 
        confidence: "High"
    },
    { 
        country: "South Korea", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Foreign insurers may operate but registration required.** Non-resident insurers can provide marine cargo cover but must register with the Financial Services Commission. In practice, importers frequently use local Korean policies for ease of claims processing and customs acceptance. Exports freely placed abroad.", 
        confidence: "Medium-High"
    },
    { 
        country: "Taiwan", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Marine cargo may be written cross-border but tax and practical barriers exist.** No absolute legal ban on foreign placement, but premiums paid abroad may face withholding tax and non-local policies can encounter delays in claims settlement and bank/document acceptance.", 
        confidence: "Medium"
    },
    { 
        country: "Thailand", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **VAT incentive applies to locally-placed export cover only.** No law strictly prohibits foreign placement but the Revenue Department generally expects Thai-sourced insurance business to be placed with Thai insurers. Exports: VAT exemption encourages local placement but foreign cover is not illegal. GATS commitments unbound except for MAT insurance.", 
        confidence: "Medium-High"
    },
    { 
        country: "Vietnam", 
        region: "Asia", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Local insurer preferred; foreign-invested carriers permitted.** At least 51% of insurance of inbound cargo is expected to be placed with Vietnamese-licensed insurers (including foreign-invested entities). Exports may be freely placed abroad. Implementation is subject to regulatory change — confirm latest circulars.", 
        confidence: "Medium"
    },

    // ========== AMERICAS ==========
    { 
        country: "Canada", 
        region: "North America", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Open market — no legal requirement to use local insurer.** Foreign insurers may write marine cargo risks on a cross-border basis. Provincial insurance regulation generally focuses on property and casualty; marine is federally regulated and largely open to cross-border placement.", 
        confidence: "High"
    },
    { 
        country: "Mexico", 
        region: "North America", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Majority local capital requirement applies in many cases.** Foreign transport insurance is generally not accepted for CIF, CIP or subsequent transport into Mexico. Imports typically require a Mexican-licensed insurer. Exports: freely placed abroad. Buyer may need to declare CIF goods as FOB for customs purposes — confirm Incoterm alignment.", 
        confidence: "Medium-High"
    },
    { 
        country: "United States", 
        region: "North America", 
        status: "restricted", 
        tradeDirections: ["Import", "Transit"], 
        notes: "⚠️ **Federal maritime open; state-level restrictions apply.** Federal law does not mandate local placement for ocean marine cargo entering the US. However, certain states and specific cargo types (e.g., hazardous, regulated commodities) require local admitted cover. Non-admitted and reinsurance rules vary by state. Exports freely insurable worldwide.", 
        confidence: "Medium-High"
    },
    { 
        country: "Argentina", 
        region: "South America", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for most imports.** Marine cargo entering Argentina generally must be insured with an Argentine-licensed insurer. Exports may be placed with foreign carriers subject to exchange control declarations. Rules are subject to periodic economic reform — verify current position.", 
        confidence: "High"
    },
    { 
        country: "Brazil", 
        region: "South America", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Import cargo must be placed with SUSEP-certified local insurer.** Brazilian law requires CIF imports to be insured locally. Only policies issued by a Brazilian insurer registered with SUSEP are legally valid for import customs purposes. IOF tax (0.38%) applies to all locally placed premiums. Exports: no local requirement — freely placed abroad under Freedom of Services principles.", 
        confidence: "High"
    },
    { 
        country: "Chile", 
        region: "South America", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Open market — no mandatory local placement.** Foreign insurers may provide marine cargo cover on a cross-border basis without establishment requirements. Exports and imports equally open. Market practice: local agents often used for claims assistance but not legally required.", 
        confidence: "High"
    },
    { 
        country: "Colombia", 
        region: "South America", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer required for import customs and claims.** Regardless of Incoterm used, Colombian customs and courts require a locally registered insurer for import cargo claims. Foreign CIF policies are generally not recognised domestically — a local policy is additionally required. Exports freely placed abroad.", 
        confidence: "High"
    },
    { 
        country: "Peru", 
        region: "South America", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Local insurer strongly preferred; foreign not prohibited.** There is no absolute legal ban on foreign placement, but customs and banking practices effectively require a locally issued policy for import clearance. Exports may be freely placed abroad.", 
        confidence: "Medium-High"
    },

 // ========== AFRICA & MIDDLE EAST ==========
    { 
        country: "Egypt", 
        region: "Africa", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for imports.** Marine cargo entering Egypt must be insured with an Egyptian-licensed insurer. The policy certificate is required for customs clearance. Exports may be freely placed with foreign insurers.", 
        confidence: "High"
    },
    { 
        country: "Ghana", 
        region: "Africa", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local cover certificate required for all imports.** Ghana Customs requires evidence of insurance issued by a Ghana-licensed insurer before cargo can be cleared. Exports: freely insurable abroad.", 
        confidence: "High"
    },
    { 
        country: "Kenya", 
        region: "Africa", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Preferential local placement rule applies.** Imports into Kenya must generally be insured with a locally licensed insurer; foreign placement is legally permitted but subject to approval and may face customs non-acceptance. Exports freely placed abroad.", 
        confidence: "Medium-High"
    },
    { 
        country: "Morocco", 
        region: "Africa", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for imports.** All marine cargo entering Morocco must be insured by a Moroccan-licensed insurer. Exports may be freely placed with foreign insurers.", 
        confidence: "High"
    },
    { 
        country: "Nigeria", 
        region: "Africa", 
        status: "mandatory", 
        tradeDirections: ["Import", "Transit"], 
        notes: "🔒 **Minimum 100% cargo value must be placed with local insurer.** The Nigeria Insurance Act mandates that all imports into Nigeria be insured by a Nigerian-licensed insurer using a CIF basis. Transit goods are similarly covered unless specifically exempted. Exports: freely placed abroad.", 
        confidence: "High"
    },
    { 
        country: "South Africa", 
        region: "Africa", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **No legal restriction; Freedom of Services applies in practice.** There is no law requiring marine cargo to be insured locally. Foreign insurers may write South African risks on a cross-border basis. Note: VAT and exchange control declarations may apply to premium payments abroad.", 
        confidence: "Medium-High"
    },
    { 
        country: "Saudi Arabia", 
        region: "Middle East", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for inbound shipments.** All imported cargo must be insured by a Saudi-licensed insurer registered with SAMA. Exports: freely placed abroad.", 
        confidence: "High"
    },
    { 
        country: "United Arab Emirates (Dubai)", 
        region: "Middle East", 
        status: "free", 
        tradeDirections: ["Import", "Export", "Transit"], 
        notes: "✅ **Open market — hub status supports Freedom of Services.** Particularly within free zones, no local placement requirement exists. Foreign insurers may write UAE risks. For mainland import customs, evidence of cover is needed but policy origin is not restricted — can be international or local.", 
        confidence: "High"
    },
    { 
        country: "Israel", 
        region: "Middle East", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Local insurer strongly preferred; foreign not prohibited.** No absolute legal ban on foreign placement, but in practice Israeli customs and banks expect a locally issued policy for import clearance. Exports freely placed abroad.", 
        confidence: "Medium-High"
    },
    { 
        country: "Kuwait", 
        region: "Middle East", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for imports.** Kuwaiti law requires all inbound cargo to be insured with a Kuwait-licensed insurer. Exports may be freely placed abroad.", 
        confidence: "High"
    },
    { 
        country: "Qatar", 
        region: "Middle East", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for imports.** Marine cargo entering Qatar must be insured with a Qatar-licensed insurer. Exports freely placed abroad.", 
        confidence: "High"
    },
    { 
        country: "Oman", 
        region: "Middle East", 
        status: "mandatory", 
        tradeDirections: ["Import"], 
        notes: "🔒 **Local insurer compulsory for imports.** The Sultanate requires all imported goods to be insured with an Omani-licensed insurer. Exports freely placed abroad.", 
        confidence: "High"
    },
    { 
        country: "Jordan", 
        region: "Middle East", 
        status: "restricted", 
        tradeDirections: ["Import"], 
        notes: "⚠️ **Local insurer preferred; foreign placement permitted with approval.** Import cargo insurance may technically be placed abroad but Jordanian customs routinely requires a locally issued certificate. Exports freely placed abroad.", 
        confidence: "Medium"
    }
];

// ---------- State ----------
let currentView = 'card';
let currentSort = 'az';
let currentFilter = 'all';
let searchTerm = '';
let tradeFilter = 'all';
let confidenceFilter = 'all';

// ---------- Helper Functions ----------
function getStatusLabel(status) {
    const labels = {
        free: '✅ Open Market',
        restricted: '⚠️ Restricted',
        mandatory: '🔒 Local Required'
    };
    return labels[status] || status;
}

// ---------- DOM Elements ----------
const countryContainer = document.getElementById('countryContainer');
const searchInput = document.getElementById('searchInput');
const disclaimerBanner = document.getElementById('disclaimerBanner');
const printBtn = document.getElementById('printBtn');
const tradeFilterEl = document.getElementById('tradeFilter');
const confidenceFilterEl = document.getElementById('confidenceFilter');

// ---------- Initialise ----------
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Page loaded — initialising...');
    attachEventListeners();
    render();
});

function attachEventListeners() {
    // Search
    searchInput.addEventListener('input', e => {
        searchTerm = e.target.value.toLowerCase();
        render();
    });

    // Allow Enter key in search box
    searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            searchTerm = e.target.value.toLowerCase();
            render();
        }
    });

    // Trade filter
    tradeFilterEl.addEventListener('change', e => {
        tradeFilter = e.target.value;
        render();
    });

    // Confidence filter
    confidenceFilterEl.addEventListener('change', e => {
        confidenceFilter = e.target.value;
        render();
    });

    // Status filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            updateButtonState('.filter-btn', btn);
            render();
        });
    });

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentSort = btn.dataset.sort;
            updateButtonState('.sort-btn', btn);
            render();
        });
    });

    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentView = btn.dataset.view;
            updateButtonState('.view-btn', btn);
            render();
        });
    });

    // Print
    printBtn.addEventListener('click', () => {
        window.print();
    });
}

function updateButtonState(selector, activeBtn) {
    document.querySelectorAll(selector).forEach(b => b.classList.remove('active'));
    activeBtn.classList.add('active');
}

// ---------- Filter & Sort Logic ----------
function getFilteredData() {
    let data = [...countryData];

    // Status filter
    if (currentFilter !== 'all') {
        data = data.filter(d => d.status === currentFilter);
    }

    // Trade direction filter
    if (tradeFilter !== 'all') {
        data = data.filter(d => d.tradeDirections.includes(tradeFilter));
    }

    // Confidence filter
    if (confidenceFilter !== 'all') {
        data = data.filter(d => d.confidence === confidenceFilter);
    }

    // Search
    if (searchTerm) {
        data = data.filter(d =>
            d.country.toLowerCase().includes(searchTerm) ||
            d.region.toLowerCase().includes(searchTerm) ||
            d.notes.toLowerCase().includes(searchTerm)
        );
    }

    // Sort
    if (currentSort === 'az') {
        data.sort((a, b) => a.country.localeCompare(b.country));
    } else if (currentSort === 'region') {
        data.sort((a, b) => a.region.localeCompare(b.region) || a.country.localeCompare(b.country));
    }

    return data;
}

// ---------- Render Functions ----------
function render() {
    const filtered = getFilteredData();

    if (filtered.length === 0) {
        countryContainer.innerHTML = `<p style="text-align:center; color:#64748b; padding:2rem;">No countries match your current filters.</p>`;
        return;
    }

    if (currentView === 'card') {
        renderCardView(filtered);
    } else {
        renderTableView(filtered);
    }

    // Disclaimer banner on any active filter
    const anyFilter = currentFilter !== 'all' || tradeFilter !== 'all' || confidenceFilter !== 'all' || searchTerm;
    disclaimerBanner.style.display = anyFilter ? 'block' : 'none';
    disclaimerBanner.innerHTML = `<strong>⚠️ Filtered view — not a complete list:</strong> ${filtered.length} of ${countryData.length} entries shown. Always verify with local regulators.`;
}

function renderCardView(data) {
    countryContainer.innerHTML = `
        <div class="country-grid">
            ${data.map(d => `
                <div class="country-card status-${d.status}">
                    <h3>
                        ${d.country}
                        <span class="region-tag">${d.region}</span>
                    </h3>
                    <span class="status-badge ${d.status}">${getStatusLabel(d.status)}</span>
                    <div class="detail-row"><strong>Applies to:</strong> ${d.tradeDirections.join(', ')}</div>
                    <div class="detail-row"><strong>Notes:</strong> ${d.notes}</div>
                    <div class="confidence">Confidence: ${d.confidence}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderTableView(data) {
    countryContainer.innerHTML = `
        <div class="table-wrapper">
            <table class="country-table">
                <thead>
                    <tr>
                        <th>Country / Region</th>
                        <th>Status</th>
                        <th>Trade Directions</th>
                        <th>Notes</th>
                        <th>Confidence</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.map(d => `
                        <tr>
                            <td><strong>${d.country}</strong><br><small>${d.region}</small></td>
                            <td><span class="status-badge ${d.status}">${getStatusLabel(d.status)}</span></td>
                            <td>${d.tradeDirections.join(', ')}</td>
                            <td>${d.notes}</td>
                            <td>${d.confidence}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

