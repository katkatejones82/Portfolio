const baseInsuredData = {
  "GOUDSMIT MAGNETICS (UK) LTD": { premium: 250000 },
  "PARS FOODS": { premium: 180000 },
  "Global Freight Ltd": { premium: 750000 },
  "Asian Cargo Pte": { premium: 420000 },
  "Nordic Shipping AB": { premium: 320000 },
  "Mediterranean Traders SRL": { premium: 285000 },
  "UK Cold Chain Ltd": { premium: 195000 },
  "Pacific Logistics Inc": { premium: 510000 }
};

const baseClaims = [
  { reference: "CAR-2026-001", insured: "PARS FOODS", cargoType: "Reefer / Perishables", route: "UK → Bermuda", grossIncurred: 37998.37, paid: 37998.37, recovered: 14602.01, netIncurred: 23396.36, status: "Closed", handler: "Lesley Price", description: "Temperature control failure — perishable cargo unfit on arrival" },
  { reference: "CAR-2026-002", insured: "Global Freight Ltd", cargoType: "Electronics / General", route: "Felixstowe → Rotterdam", grossIncurred: 45800.00, paid: 35000.00, recovered: 0.00, netIncurred: 45800.00, status: "Open", handler: "Sarah Jones", description: "Water ingress — containerised electronics damaged in transit" },
  { reference: "CAR-2026-003", insured: "Asian Cargo Pte", cargoType: "General / Containers", route: "Manila → Singapore", grossIncurred: 128500.00, paid: 0.00, recovered: 0.00, netIncurred: 128500.00, status: "Open", handler: "David Chen", description: "Total loss — typhoon damage to 3 containers at port" },
  { reference: "CAR-2026-004", insured: "Nordic Shipping AB", cargoType: "Heavy Machinery / Deck Cargo", route: "Oslo → Hamburg", grossIncurred: 82450.00, paid: 61837.50, recovered: 20612.50, netIncurred: 61837.50, status: "Closed", handler: "Emma Lindqvist", description: "Deck cargo shifted — storm damage, salvage completed" },
  { reference: "CAR-2026-005", insured: "Mediterranean Traders SRL", cargoType: "Reefer / Fresh Produce", route: "Valencia → Barcelona", grossIncurred: 28750.00, paid: 28750.00, recovered: 0.00, netIncurred: 28750.00, status: "Closed", handler: "Marco Rossi", description: "Reefer unit malfunction — fruit cargo spoiled" },
  { reference: "CAR-2026-006", insured: "UK Cold Chain Ltd", cargoType: "Chilled Food / Refrigerated", route: "London → Edinburgh", grossIncurred: 15680.00, paid: 15680.00, recovered: 3200.00, netIncurred: 12480.00, status: "Open", handler: "Lesley Price", description: "Trailer cooling failure — chilled goods written off" },
  { reference: "CAR-2026-007", insured: "Pacific Logistics Inc", cargoType: "High-Value Machinery", route: "Shanghai → Los Angeles", grossIncurred: 215000.00, paid: 100000.00, recovered: 0.00, netIncurred: 215000.00, status: "Open", handler: "Sarah Jones", description: "Vessel fire — 3 containers declared total loss" },
  { reference: "CAR-2026-008", insured: "Global Freight Ltd", cargoType: "General Merchandise", route: "Liverpool → Manchester", grossIncurred: 9200.00, paid: 9200.00, recovered: 0.00, netIncurred: 9200.00, status: "Closed", handler: "Sarah Jones", description: "Shortage — 2 pallets missing at delivery" },
  { reference: "CAR-2026-009", insured: "Asian Cargo Pte", cargoType: "Consumer Goods", route: "Kuala Lumpur → Singapore", grossIncurred: 18500.00, paid: 0.00, recovered: 0.00, netIncurred: 18500.00, status: "Open", handler: "David Chen", description: "Road accident — truck overturned en route to port" },
  { reference: "CAR-2026-010", insured: "GOUDSMIT MAGNETICS (UK) LTD", cargoType: "Industrial Components", route: "Birmingham → London", grossIncurred: 59975.02, paid: 59975.02, recovered: 0.00, netIncurred: 59975.02, status: "Closed", handler: "Lesley Price", description: "Transit damage — industrial components damaged in road shipment" }
];

// ✅ FORCE fresh start — clear old data on load
localStorage.removeItem("marineClaims");
localStorage.removeItem("marineInsured");

let claimsData = [...baseClaims];
let insuredData = {...baseInsuredData};

localStorage.setItem("marineClaims", JSON.stringify(claimsData));
localStorage.setItem("marineInsured", JSON.stringify(insuredData));

function saveClaims() {
  localStorage.setItem("marineClaims", JSON.stringify(claimsData));
  localStorage.setItem("marineInsured", JSON.stringify(insuredData));
}

