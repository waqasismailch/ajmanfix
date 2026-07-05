/**
 * AJMANFIX Mobile — Google Apps Script backend
 *
 * ONE Sheet, TWO tabs:
 *   1) "Config"  — Cell A2 = active phone (digits, e.g. 971501234567)
 *                  Cell B2 = active WhatsApp (optional, defaults to A2)
 *   2) "Leads"   — auto-populated: Timestamp | Name | Phone | Service | Area | Time | Notes | Source
 *
 * DEPLOY:
 *   Extensions → Apps Script → paste this file → Deploy → New Deployment →
 *   Type: Web app → Execute as: Me → Who has access: Anyone → Deploy.
 *   Copy the /exec URL and paste it into src/lib/config.ts CONFIG_ENDPOINT.
 *
 * ADMIN CHANGES NUMBER LATER:
 *   Just open the Sheet and edit Config!A2. All installed apps pick it up on next launch.
 */

const SHEET_ID = 'PASTE_YOUR_SHEET_ID_HERE';

function _sheet(name) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (name === 'Config') {
      sh.getRange('A1:C1').setValues([['Phone','WhatsApp','UpdatedAt']]);
      sh.getRange('A2:C2').setValues([['971500000000','971500000000', new Date()]]);
    }
    if (name === 'Leads') {
      sh.getRange('A1:H1').setValues([['Timestamp','Name','Phone','Service','Area','Time','Notes','Source']]);
    }
  }
  return sh;
}

function _json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e.parameter.action || 'config').toLowerCase();
  if (action === 'config') {
    const sh = _sheet('Config');
    const row = sh.getRange('A2:C2').getValues()[0];
    return _json({
      phone: String(row[0] || '').replace(/\D/g,''),
      whatsapp: String(row[1] || row[0] || '').replace(/\D/g,''),
      updatedAt: row[2] ? new Date(row[2]).toISOString() : null
    });
  }
  return _json({ ok: true });
}

function doPost(e) {
  try {
    const action = (e.parameter.action || 'lead').toLowerCase();
    const body = JSON.parse(e.postData.contents || '{}');
    if (action === 'lead') {
      const sh = _sheet('Leads');
      sh.appendRow([
        new Date(),
        String(body.name || '').slice(0,120),
        String(body.phone || '').slice(0,40),
        String(body.service || '').slice(0,120),
        String(body.area || '').slice(0,120),
        String(body.time || '').slice(0,60),
        String(body.notes || '').slice(0,1000),
        String(body.source || 'mobile_app').slice(0,40)
      ]);
      return _json({ ok: true });
    }
    return _json({ ok: false, error: 'unknown action' });
  } catch (err) {
    return _json({ ok: false, error: String(err) });
  }
}
