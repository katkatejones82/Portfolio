function formatMoney(amount) {
  return '£' + Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

function addNewLoss() {
  const ref = document.getElementById('newRef').value.trim();
  const insured = document.getElementById('newInsured').value.trim();
  const cargoType = document.getElementById('newCargoType').value.trim();
  const route = document.getElementById('newRoute').value.trim();
  const gross = Number(document.getElementById('newGross').value || 0);
  const paid = Number(document.getElementById('newPaid').value || 0);
  const recovered = Number(document.getElementById('newRecovered').value || 0);
  const status = document.getElementById('newStatus').value;
  const handler = document.getElementById('newHandler').value.trim();
  const desc = document.getElementById('newDesc').value.trim();

  if (!ref || !insured) {
    alert("⚠️ Please enter Reference and Insured Name");
    return;
  }

  const exists = claimsData.find(c => c.reference.toLowerCase() === ref.toLowerCase());
  if (exists) {
    alert("⚠️ This reference already exists!");
    return;
  }

  const net = gross - recovered;

  const newClaim = {
    reference: ref,
    insured: insured,
    cargoType: cargoType,
    route: route,
    grossIncurred: gross,
    paid: paid,
    recovered: recovered,
    netIncurred: net,
    status: status,
    handler: handler,
    description: desc
  };

  claimsData.push(newClaim);
  
  if (!insuredData[insured]) {
    insuredData[insured] = { premium: 0 };
  }
  
  saveClaims();
  alert("✅ New cargo claim saved! Returning to Dashboard...");
  window.location.href = 'index.html';
}
