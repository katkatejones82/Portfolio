=============================================
  MARINE CARGO CLAIMS DASHBOARD
  Version: 1.0
  Updated: 30 November 2026
=============================================

📁 FILES INCLUDED
----------------
index.html          → Main dashboard & claims register
new-claim.html      → Form to log new claims
data.js             → Sample data & local storage handling
app.js              → Dashboard display, search & filtering
new-claim.js        → New claim form handling
styles.css          → Visual styling
README.txt          → This file


🚀 HOW TO USE
-------------
1. Open index.html in your web browser
   (Chrome, Edge, or Firefox recommended)

2. You'll see:
   - Overview cards (Total Claims, Gross Incurred, etc.)
   - Search bar to find claims
   - Insured Profile lookup
   - Full claims register table

3. To add a new claim:
   → Click "➕ Log New Claim" button
   → Fill in the form (Reference and Insured Name are required)
   → Click "Save New Cargo Claim"
   → Automatically returns to Dashboard — your new claim appears at the bottom!

4. Search claims:
   → Type any keyword in the search box → click "Search"
   → Click "Show All Claims" to reset

5. View insured profile:
   → Enter a name (e.g. "PARS FOODS") → click "View Profile"
   → Shows total claims, totals, and loss ratio


🔒 DATA STORAGE
---------------
- Claims are saved automatically to your browser's Local Storage
- Data stays even after closing the browser
- New claims are added to the existing list
- Clearing browser data will reset to the original 10 sample claims


⚠️ TROUBLESHOOTING
------------------
Claims not showing?
  1. Press F12 → go to Application → Local Storage
  2. Delete "marineClaims" and "marineInsured"
  3. Hard refresh: Ctrl + F5 (Windows) or Cmd + Shift + R (Mac)
  4. Reopen index.html — fresh sample data will load

New claim not appearing after saving?
  → Make sure ALL 6 files are in the SAME folder
  → Check that data.js, app.js, and new-claim.js have no missing code
  → Clear old storage data (steps above) and try again


📝 SAMPLE DATA INCLUDED
-----------------------
10 pre-loaded cargo claims covering:
  PARS FOODS, Global Freight Ltd, Asian Cargo Pte,
  Nordic Shipping AB, Mediterranean Traders SRL,
  UK Cold Chain Ltd, Pacific Logistics Inc,
  GOUDSMIT MAGNETICS (UK) LTD


💡 TIPS
-------
- Reference numbers must be unique
- Leave optional fields blank if not applicable
- Gross Incurred minus Recovered = Net Incurred (calculated automatically)
- Loss Ratio = Net Incurred ÷ Premium (only shows for insureds with a premium value)
