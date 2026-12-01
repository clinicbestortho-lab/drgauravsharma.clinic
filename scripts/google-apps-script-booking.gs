/**
 * Google Apps Script Web App for Dr. Gaurav Sharma Orthopaedic Clinic
 * Captures online BookingForm submissions into Google Sheets + sends branded Gmail alerts
 * Target recipient: clinicbestortho@gmail.com
 */

var RECIPIENT_EMAIL = 'clinicbestortho@gmail.com';
var SHEET_NAME = 'Bookings';
var SPREADSHEET_TITLE = 'Dr. Gaurav Sharma Clinic — OPD Bookings';
// Optional: set Script Property "WEBHOOK_SECRET" in Project Settings -> Script Properties
// or leave empty if not using a secret.

function getOrCreateBookingsSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    var props = PropertiesService.getScriptProperties();
    var sheetId = props.getProperty('SPREADSHEET_ID');
    if (sheetId) {
      try {
        ss = SpreadsheetApp.openById(sheetId);
      } catch (err) {
        ss = null;
      }
    }
    if (!ss) {
      ss = SpreadsheetApp.create(SPREADSHEET_TITLE);
      props.setProperty('SPREADSHEET_ID', ss.getId());
    }
  }

  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    var first = ss.getSheets()[0];
    if (first && first.getLastRow() === 0 && first.getName() === 'Sheet1') {
      first.setName(SHEET_NAME);
      sheet = first;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }

  if (sheet.getLastRow() === 0) {
    var headers = [
      'Submitted At (IST)',
      'Booking Ref',
      'Patient Name',
      'Mobile Number',
      'Preferred Date',
      'Session',
      'Clinical Concern',
      'Clinical Notes',
      'Source',
      'Status',
    ];
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0F2744');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, headers.length, 170);
  }

  return { ss: ss, sheet: sheet };
}

function escapeHtml_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var expectedSecret = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
    if (expectedSecret && data.secret !== expectedSecret) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Unauthorized' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var istTime = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'dd MMM yyyy, hh:mm a'
    );

    var bookingId = String(data.bookingId || 'GS-MANUAL');
    var fullName = String(data.fullName || '');
    var phoneNumber = String(data.phoneNumber || '');
    var preferredDate = String(data.preferredDate || '');
    var preferredSession = String(data.preferredSession || '');
    var concern = String(data.concern || '');
    var notes = String(data.notes || '—');
    var source = String(data.source || 'drgauravsharma.clinic');

    var store = getOrCreateBookingsSheet_();
    var sheet = store.sheet;
    sheet.appendRow([
      istTime,
      bookingId,
      fullName,
      "'" + phoneNumber,
      preferredDate,
      preferredSession,
      concern,
      notes,
      source,
      'New',
    ]);

    var waDigits = phoneNumber.replace(/\D/g, '');
    if (waDigits.length === 10) {
      waDigits = '91' + waDigits;
    }
    var waReplyText = encodeURIComponent(
      'Namaste ' +
        fullName +
        ', this is Dr. Gaurav Sharma Orthopaedic Clinic (Sikandra, Agra). We have received your consultation request (' +
        bookingId +
        ') for ' +
        preferredDate +
        ' (' +
        preferredSession +
        '). Our reception desk is confirming your slot.'
    );
    var waReplyUrl = 'https://wa.me/' + waDigits + '?text=' + waReplyText;
    var sheetUrl = store.ss.getUrl();

    var htmlBody =
      '<div style="font-family:Arial,Helvetica,sans-serif;background:#FAF8F4;padding:24px;color:#1A2530;">' +
      '<div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2DBD0;border-radius:16px;overflow:hidden;">' +
      '<div style="background:#0F2744;padding:20px 24px;color:#FFFFFF;">' +
      '<div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#38BDF8;font-weight:bold;">Dr. Gaurav Sharma Orthopaedic Clinic · Sikandra, Agra</div>' +
      '<h2 style="margin:6px 0 0;font-size:20px;font-weight:bold;">New OPD Consultation Request (' +
      escapeHtml_(bookingId) +
      ')</h2>' +
      '</div>' +
      '<div style="padding:24px;">' +
      '<p style="margin:0 0 16px;font-size:14px;color:#475569;">A patient has submitted an online appointment request on <strong>' +
      escapeHtml_(source) +
      '</strong>.</p>' +
      '<table style="width:100%;border-collapse:collapse;font-size:14px;background:#FAF8F4;border:1px solid #EAE4D9;border-radius:10px;">' +
      '<tr><td style="padding:10px 14px;color:#64748B;border-bottom:1px solid #EAE4D9;width:38%;">Booking Ref</td><td style="padding:10px 14px;font-weight:bold;color:#0F2744;border-bottom:1px solid #EAE4D9;">' +
      escapeHtml_(bookingId) +
      '</td></tr>' +
      '<tr><td style="padding:10px 14px;color:#64748B;border-bottom:1px solid #EAE4D9;">Patient Name</td><td style="padding:10px 14px;font-weight:bold;color:#0F2744;border-bottom:1px solid #EAE4D9;">' +
      escapeHtml_(fullName) +
      '</td></tr>' +
      '<tr><td style="padding:10px 14px;color:#64748B;border-bottom:1px solid #EAE4D9;">Mobile Number</td><td style="padding:10px 14px;font-weight:bold;color:#0D7E8A;border-bottom:1px solid #EAE4D9;">' +
      escapeHtml_(phoneNumber) +
      '</td></tr>' +
      '<tr><td style="padding:10px 14px;color:#64748B;border-bottom:1px solid #EAE4D9;">Preferred Date</td><td style="padding:10px 14px;font-weight:bold;color:#0F2744;border-bottom:1px solid #EAE4D9;">' +
      escapeHtml_(preferredDate) +
      '</td></tr>' +
      '<tr><td style="padding:10px 14px;color:#64748B;border-bottom:1px solid #EAE4D9;">OPD Session</td><td style="padding:10px 14px;font-weight:bold;color:#0F2744;text-transform:capitalize;border-bottom:1px solid #EAE4D9;">' +
      escapeHtml_(preferredSession) +
      '</td></tr>' +
      '<tr><td style="padding:10px 14px;color:#64748B;border-bottom:1px solid #EAE4D9;">Clinical Concern</td><td style="padding:10px 14px;font-weight:bold;color:#0F2744;border-bottom:1px solid #EAE4D9;">' +
      escapeHtml_(concern) +
      '</td></tr>' +
      '<tr><td style="padding:10px 14px;color:#64748B;">Symptoms / Notes</td><td style="padding:10px 14px;color:#334155;">' +
      escapeHtml_(notes) +
      '</td></tr>' +
      '</table>' +
      '<div style="margin-top:20px;">' +
      '<a href="tel:' +
      escapeHtml_(phoneNumber) +
      '" style="display:inline-block;padding:10px 18px;background:#0F2744;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:bold;margin-right:8px;">Call Patient</a>' +
      '<a href="' +
      waReplyUrl +
      '" style="display:inline-block;padding:10px 18px;background:#25D366;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:bold;margin-right:8px;">Confirm on WhatsApp</a>' +
      '<a href="' +
      sheetUrl +
      '" style="display:inline-block;padding:10px 18px;background:#0D7E8A;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:bold;">Open Bookings Sheet</a>' +
      '</div>' +
      '<p style="margin:18px 0 0;font-size:11px;color:#7C8894;">Submitted at: ' +
      escapeHtml_(istTime) +
      ' IST</p>' +
      '</div></div></div>';

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      subject: '[OPD Booking ' + bookingId + '] ' + fullName + ' — ' + concern,
      htmlBody: htmlBody,
      name: 'Dr. Gaurav Sharma Clinic Desk',
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, bookingId: bookingId, sheetUrl: sheetUrl })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'Dr. Gaurav Sharma Clinic Booking Webhook' })
  ).setMimeType(ContentService.MimeType.JSON);
}
