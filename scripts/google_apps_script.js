/**
 * Vilasta Contact Form — Google Apps Script Handler
 * 
 * HOW TO DEPLOY:
 * 1. Go to https://script.google.com and create a new project.
 * 2. Paste this entire code into the editor, replacing the default content.
 * 3. Update SPREADSHEET_ID below with your Google Sheet's ID
 *    (it's in the URL: docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit)
 * 4. Make sure your Google Sheet has two tabs named exactly:
 *    - "Reality"
 *    - "Academy"
 *    Each tab should have headers in Row 1: Timestamp | Name | Email | Phone | Message
 * 5. Click "Deploy" → "New Deployment"
 * 6. Select Type: "Web App"
 * 7. Set "Execute as": Me (your account)
 * 8. Set "Who has access": Anyone
 * 9. Click "Deploy", authorize access, then copy the Web App URL.
 * 10. Paste the URL into your .env.local file:
 *     NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
 * 11. Restart your Next.js dev server.
 */

const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";

// ─── MAIN HANDLER ────────────────────────────────────────────────────────────

function doPost(e) {
  try {
    // Parse the incoming JSON body
    const body = JSON.parse(e.postData.contents);
    const { name, email, phone, message, formType } = body;

    // Validate required fields
    if (!name || !phone) {
      return buildResponse({ result: "error", message: "Name and phone are required." });
    }

    // Determine which sheet tab to write to
    const sheetName = formType === "academy" ? "Academy" : "Reality";

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      return buildResponse({ result: "error", message: `Sheet "${sheetName}" not found.` });
    }

    // Append the row: Timestamp | Name | Email | Phone | Message
    // Phone is prefixed with ' to force Google Sheets to treat it as plain text
    // and prevent values like +91... being parsed as formulas.
    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    sheet.appendRow([timestamp, name || "", email || "", "'" + (phone || ""), message || ""]);

    return buildResponse({ result: "success", message: "Form submitted successfully." });

  } catch (err) {
    return buildResponse({ result: "error", message: err.toString() });
  }
}

// ─── CORS HANDLER (OPTIONS preflight) ────────────────────────────────────────

function doGet(e) {
  return buildResponse({ result: "ok", message: "Vilasta Forms API is live." });
}

// ─── HELPER ──────────────────────────────────────────────────────────────────

function buildResponse(data) {
  const output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}
