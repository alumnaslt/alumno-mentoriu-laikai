function doPost(e) {
  try {
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName("Mentoriu laikai") || spreadsheet.insertSheet("Mentoriu laikai");

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "submitted_at",
        "mentor_name",
        "study_program",
        "university",
        "period",
        "slot_date",
        "slot_time",
        "notes"
      ]);
    }

    var payload = JSON.parse(e.postData.contents || "{}");
    var slots = Array.isArray(payload.selectedSlots) ? payload.selectedSlots : [];
    var notes = payload.notes || "";

    if (!slots.length) {
      sheet.appendRow([
        payload.submittedAt || new Date().toISOString(),
        payload.mentorName || "",
        payload.studyProgram || "",
        payload.university || "",
        payload.period || "",
        "",
        "",
        notes
      ]);
    } else {
      slots.forEach(function (slot) {
        sheet.appendRow([
          payload.submittedAt || new Date().toISOString(),
          payload.mentorName || "",
          payload.studyProgram || "",
          payload.university || "",
          payload.period || "",
          slot.date || "",
          slot.time || "",
          notes
        ]);
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
