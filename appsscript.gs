/* ================================================================
   Bhole Ganesh Securities — Employee QR Verify
   Google Apps Script Web App

   SETUP STEPS:
   1. Go to https://sheets.google.com and create a new sheet
   2. Rename Sheet1 tab to: employees
   3. Add this header row (row 1):
      SN | EmpId | Name | dob | Phoneno | Email | limit | qrscanned
   4. Paste your employee data from emplist.txt (rows 2 onward)
   5. Open Extensions > Apps Script
   6. Delete any existing code, paste this entire file
   7. Click Deploy > New deployment
      - Type: Web App
      - Execute as: Me
      - Who has access: Anyone
   8. Click Deploy, copy the Web App URL
   9. Paste that URL into qr-verify.html as SHEETS_URL
   ================================================================ */

const SHEET_NAME = 'employees';

function doGet(e) {
  const action = (e.parameter.action || '').trim();

  if (action === 'getAll') {
    return respond(getAllEmployees());
  }

  if (action === 'markScanned') {
    const empid = (e.parameter.empid || '').trim().toUpperCase();
    if (!empid) return respond({ ok: false, error: 'empid required' });
    return respond(markScanned(empid));
  }

  return respond({ ok: false, error: 'Unknown action' });
}

/* ── Read all employees ── */
function getAllEmployees() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) return { ok: false, error: 'Sheet "' + SHEET_NAME + '" not found' };

    const rows = sheet.getDataRange().getValues();
    if (rows.length < 2) return { ok: true, employees: [] };

    const headers = rows[0].map(h => String(h).trim().toLowerCase());
    const employees = rows.slice(1)
      .filter(row => row.some(cell => cell !== ''))
      .map(row => {
        const obj = {};
        headers.forEach((h, i) => obj[h] = String(row[i] || '').trim());
        return obj;
      });

    return { ok: true, employees };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/* ── Mark qrscanned = T for a given empid ── */
function markScanned(empid) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) return { ok: false, error: 'Sheet "' + SHEET_NAME + '" not found' };

    const rows    = sheet.getDataRange().getValues();
    const headers = rows[0].map(h => String(h).trim().toLowerCase());
    const empidIdx   = headers.indexOf('empid');
    const scannedIdx = headers.indexOf('qrscanned');

    if (empidIdx === -1 || scannedIdx === -1) {
      return { ok: false, error: 'empid or qrscanned column not found' };
    }

    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][empidIdx]).trim().toUpperCase() === empid) {
        /* +1 because Sheets rows are 1-indexed, +1 again for header row */
        sheet.getRange(i + 1, scannedIdx + 1).setValue('T');
        SpreadsheetApp.flush();
        return { ok: true, empid };
      }
    }

    return { ok: false, error: 'Employee not found: ' + empid };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/* ── Helper: return JSON response with CORS headers ── */
function respond(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
