/**
 * @OnlyCurrentDoc  (this script can only open the Sheet it's attached to)
 */

/**
 * AI Pilipinas newsletter: Google Sheet + mail merge.
 *
 * Paste this whole file into the Sheet's Extensions → Apps Script editor.
 * Setup and day-to-day use are described in the repo README ("Newsletter").
 *
 * What it does
 *  - Web app (doPost): saves sign-ups from the website form to "Subscribers"
 *    and emails a confirmation link (double opt-in).
 *  - Web app (doGet):  ?a=confirm&t=TOKEN → confirmed
 *                      ?a=unsub&t=TOKEN   → unsubscribed (one click)
 *                      add &format=json for the website's confirm/unsubscribe
 *                      pages (/newsletter/confirm/, /newsletter/unsubscribe/)
 *  - After editing this script: Deploy → Manage deployments → Edit →
 *    Version: New version → Deploy (keeps the same web app URL).
 *  - Sheet menu "Newsletter": set up sheets, send a test, send the issue to
 *    every confirmed subscriber one by one (each with its own unsubscribe link),
 *    and continue tomorrow when Google's daily email limit is reached.
 */

// ---- Settings ---------------------------------------------------------------
var SETTINGS = {
  orgName: 'AI Pilipinas',
  siteUrl: 'https://aipilipinas.ph',
  // Confirm/unsubscribe links point to pages on the website, which call this
  // script in the background. (Linking straight to script.google.com fails for
  // people signed into several Google accounts.)
  linkBase: 'https://aipilipinas.ph/newsletter',
  replyTo: '',                 // optional, e.g. 'hello@aipilipinas.org'
  maxRunMillis: 5 * 60 * 1000, // stop before Apps Script's 6-minute limit
  // Abuse limits: sign-ups that would send a confirmation email. Beyond these
  // the form says "try again later" and nothing is saved or sent. They also
  // keep part of Gmail's ~100 emails/day free for sending the newsletter.
  maxSignupsPerDay: 40,
  maxSignupsPer10Min: 10,
  minFormMillis: 2000          // forms sent faster than this are bots
};

// Only ordinary email characters; must start with a letter or number, so a
// value can never begin with = + - @ (spreadsheet formula injection).
var EMAIL_RE = /^[a-z0-9][a-z0-9._%+-]{0,63}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}$/;

var SHEET_SUBSCRIBERS = 'Subscribers';
var SHEET_ISSUE = 'Issue';
var SHEET_LOG = 'Log';
var HEADERS = ['Signed up', 'Email', 'Signed up from', 'Status', 'Token',
               'Confirmed', 'Confirmation sent', 'Last issue sent', 'Last sent at'];
var COL = { signedUp: 1, email: 2, page: 3, status: 4, token: 5,
            confirmed: 6, confirmSent: 7, lastIssue: 8, lastSentAt: 9 };

// ---- Sheet menu ---------------------------------------------------------------
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Newsletter')
    .addItem('Send test (to the test recipient only)', 'sendTest')
    .addItem('Send issue to subscribers', 'sendIssue')
    .addItem('Send remaining (after a daily-limit stop)', 'sendRemaining')
    .addSeparator()
    .addItem('Set up sheets (first time only)', 'setup')
    .addItem('Show emails left today', 'showQuota')
    .addToUi();
}

function setup() {
  var ss = SpreadsheetApp.getActive();
  var subs = ss.getSheetByName(SHEET_SUBSCRIBERS) || ss.insertSheet(SHEET_SUBSCRIBERS);
  if (subs.getLastRow() === 0) {
    subs.appendRow(HEADERS);
    subs.setFrozenRows(1);
    subs.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  // Store what visitors type as plain text, never as formulas (safe to re-run).
  subs.getRange('B:E').setNumberFormat('@');
  var issue = ss.getSheetByName(SHEET_ISSUE) || ss.insertSheet(SHEET_ISSUE);
  if (issue.getLastRow() === 0) {
    issue.getRange('A1:B4').setValues([
      ['Issue ID (change for every new issue, e.g. 2027-02)', '2027-01'],
      ['Subject', 'AI Pilipinas updates: January 2027'],
      ['Body (plain text or HTML; blank lines become paragraphs)',
       'Hi! Here is what is new at AI Pilipinas.\n\nUpcoming events: ' + SETTINGS.siteUrl + '/events/\n\nLatest news: ' + SETTINGS.siteUrl + '/news/\n\nSee you soon!'],
      ['Test recipient (your own email)', '']
    ]);
    issue.getRange('A1:A4').setFontWeight('bold');
    issue.setColumnWidth(1, 330);
    issue.setColumnWidth(2, 600);
    issue.getRange('B3').setWrap(true);
  }
  var log = ss.getSheetByName(SHEET_LOG) || ss.insertSheet(SHEET_LOG);
  if (log.getLastRow() === 0) {
    log.appendRow(['Date', 'Issue ID', 'Subject', 'Sent', 'Left to send', 'Note']);
    log.getRange(1, 1, 1, 6).setFontWeight('bold');
  }
  SpreadsheetApp.getUi().alert('Sheets are ready. Next: Deploy → New deployment → Web app (see README).');
}

function showQuota() {
  SpreadsheetApp.getUi().alert('Emails left today: ' + MailApp.getRemainingDailyQuota());
}

// ---- Web app: sign-up ------------------------------------------------------------
function doPost(e) {
  var p = (e && e.parameter) || {};
  // Bots fill every field; people never see this one.
  if (p.website) return json_({ ok: true });
  // People take more than a moment to type an email; scripts don't.
  var elapsed = Number(p.elapsed);
  if (!(elapsed >= SETTINGS.minFormMillis)) return json_({ ok: false, error: 'too_fast' });

  var email = String(p.email || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) return json_({ ok: false, error: 'invalid_email' });
  var page = cleanPath_(p.page);

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return json_({ ok: false, error: 'busy' });
  try {
    var sheet = subscribersSheet_();
    var row = findRow_(sheet, email);
    var now = new Date();
    var token;

    if (row) {
      var status = sheet.getRange(row, COL.status).getValue();
      if (status === 'confirmed') return json_({ ok: true });
      var lastSent = sheet.getRange(row, COL.confirmSent).getValue();
      if (status === 'pending' && lastSent && now - new Date(lastSent) < 24 * 3600 * 1000) {
        return json_({ ok: true });          // no more than one confirmation a day
      }
    }

    // From here on a confirmation email would be sent: apply the abuse limits.
    if (!takeSignupSlot_(now)) return json_({ ok: false, error: 'busy' });
    if (MailApp.getRemainingDailyQuota() < 1) return json_({ ok: false, error: 'busy' });

    if (row) {
      token = sheet.getRange(row, COL.token).getValue() || Utilities.getUuid();
      sheet.getRange(row, COL.status).setValue('pending');
      sheet.getRange(row, COL.token).setValue(token);
    } else {
      token = Utilities.getUuid();
      sheet.appendRow([now, safeCell_(email), safeCell_(page), 'pending', token, '', '', '', '']);
      row = sheet.getLastRow();
    }
    sendConfirmation_(email, token);
    sheet.getRange(row, COL.confirmSent).setValue(now);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Counts sign-ups per day (script properties) and per 10 minutes (cache).
// Returns false when a limit is reached. Call inside the script lock.
function takeSignupSlot_(now) {
  var day = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  var props = PropertiesService.getScriptProperties();
  var dayKey = 'signups:' + day;
  var dayCount = Number(props.getProperty(dayKey) || 0);
  var cache = CacheService.getScriptCache();
  var burstKey = 'burst:' + Math.floor(now.getTime() / 600000);
  var burstCount = Number(cache.get(burstKey) || 0);
  if (dayCount >= SETTINGS.maxSignupsPerDay || burstCount >= SETTINGS.maxSignupsPer10Min) return false;
  props.setProperty(dayKey, String(dayCount + 1));
  cache.put(burstKey, String(burstCount + 1), 900);
  // Tidy up old day counters.
  var all = props.getKeys();
  for (var i = 0; i < all.length; i++) {
    if (all[i].indexOf('signups:') === 0 && all[i] !== dayKey) props.deleteProperty(all[i]);
  }
  return true;
}

// The page a visitor signed up from: only website-path characters.
function cleanPath_(v) {
  var s = String(v || '');
  return /^\/[A-Za-z0-9\/_.-]{0,150}$/.test(s) ? s : '';
}

// Anything starting with = + - @ would be read by Sheets as a formula.
function safeCell_(v) {
  var s = String(v == null ? '' : v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

// ---- Web app: confirm / unsubscribe -----------------------------------------------
function doGet(e) {
  var p = (e && e.parameter) || {};
  var token = String(p.t || '');
  var wantJson = p.format === 'json';
  if (!token || (p.a !== 'confirm' && p.a !== 'unsub')) {
    if (wantJson) return json_({ ok: false, error: 'not_found' });
    return page_('AI Pilipinas newsletter', 'Subscribe on our website.', SETTINGS.siteUrl, 'Go to aipilipinas.ph');
  }
  var sheet = subscribersSheet_();
  var row = findRowByToken_(sheet, token);
  if (!row) {
    if (wantJson) return json_({ ok: false, error: 'not_found' });
    return page_('Link not found', 'This link is no longer valid. You can sign up again on our website.',
                 SETTINGS.siteUrl, 'Go to aipilipinas.ph');
  }
  if (p.a === 'confirm') {
    if (sheet.getRange(row, COL.status).getValue() !== 'unsubscribed') {
      sheet.getRange(row, COL.status).setValue('confirmed');
      if (!sheet.getRange(row, COL.confirmed).getValue()) sheet.getRange(row, COL.confirmed).setValue(new Date());
    }
    if (wantJson) {
      var st = sheet.getRange(row, COL.status).getValue();
      return json_({ ok: true, state: st === 'unsubscribed' ? 'unsubscribed' : 'confirmed' });
    }
    return page_("You're subscribed!", "Thanks for joining the AI Pilipinas newsletter. We'll email you about events, news and community updates.",
                 SETTINGS.siteUrl + '/events/', 'See upcoming events');
  }
  sheet.getRange(row, COL.status).setValue('unsubscribed');
  if (wantJson) return json_({ ok: true, state: 'unsubscribed' });
  return page_("You've been unsubscribed", "You won't receive AI Pilipinas newsletters anymore. You can subscribe again on our website anytime.",
               SETTINGS.siteUrl, 'Go to aipilipinas.ph');
}

// ---- Sending ---------------------------------------------------------------------
function sendTest() {
  var issue = readIssue_();
  var ui = SpreadsheetApp.getUi();
  if (!issue.testTo) { ui.alert('Add your email in the Issue sheet, cell B4 (Test recipient).'); return; }
  sendIssueEmail_(issue.testTo, issue, SETTINGS.linkBase + '/unsubscribe/?t=TEST');
  ui.alert('Test sent to ' + issue.testTo + '. Check it looks right before sending to everyone.');
}

function sendIssue() { runSend_(false); }
function sendRemaining() { runSend_(true); }

function runSend_(continuing) {
  var ui = SpreadsheetApp.getUi();
  var issue = readIssue_();
  if (!issue.id || !issue.subject || !issue.body) { ui.alert('Fill in Issue ID, Subject and Body in the Issue sheet first.'); return; }

  var sheet = subscribersSheet_();
  var data = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues() : [];
  var todo = [];
  data.forEach(function (r, i) {
    if (r[COL.status - 1] === 'confirmed' && r[COL.lastIssue - 1] !== issue.id) todo.push(i + 2);
  });
  if (!todo.length) { ui.alert('Everyone confirmed has already received issue "' + issue.id + '".'); return; }

  var quota = MailApp.getRemainingDailyQuota();
  var msg = (continuing ? 'Continue sending' : 'Send') + ' "' + issue.subject + '" to ' + todo.length +
            ' subscriber(s)?\n\nEmails left today: ' + quota +
            (quota < todo.length ? '\nThe rest can be sent tomorrow with "Send remaining".' : '');
  if (ui.alert(msg, ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;

  var start = Date.now(), sent = 0, note = '';
  for (var k = 0; k < todo.length; k++) {
    if (MailApp.getRemainingDailyQuota() < 1) { note = 'Stopped: daily email limit reached. Use "Send remaining" tomorrow.'; break; }
    if (Date.now() - start > SETTINGS.maxRunMillis) { note = 'Paused: time limit. Use "Send remaining" now.'; break; }
    var row = todo[k];
    var r = data[row - 2];
    try {
      sendIssueEmail_(r[COL.email - 1], issue, SETTINGS.linkBase + '/unsubscribe/?t=' + encodeURIComponent(r[COL.token - 1]));
      sheet.getRange(row, COL.lastIssue, 1, 2).setValues([[issue.id, new Date()]]);
      sent++;
    } catch (err) {
      note = 'Error at ' + r[COL.email - 1] + ': ' + err.message;
      break;
    }
  }
  var left = todo.length - sent;
  logSheet_().appendRow([new Date(), issue.id, issue.subject, sent, left, note]);
  ui.alert('Sent: ' + sent + '. Left to send: ' + left + (note ? '\n\n' + note : ''));
}

function sendIssueEmail_(to, issue, unsubUrl) {
  var body = issue.body.replace(/\{\{\s*unsubscribe_url\s*\}\}/g, unsubUrl);
  var html = /<[a-z][\s\S]*>/i.test(body) ? body : textToHtml_(body);
  var footerText = "You're receiving this because you subscribed at aipilipinas.ph.\nUnsubscribe: " + unsubUrl;
  var footerHtml = '<p style="margin-top:32px;padding-top:12px;border-top:1px solid #e8dccb;color:#6b5b4b;font-size:12px">' +
    "You're receiving this because you subscribed at " +
    '<a href="' + SETTINGS.siteUrl + '" style="color:#8B1A1A">aipilipinas.ph</a>. ' +
    '<a href="' + unsubUrl + '" style="color:#8B1A1A">Unsubscribe</a></p>';
  var opts = {
    to: to,
    subject: issue.subject,
    name: SETTINGS.orgName,
    body: stripHtml_(body) + '\n\n--\n' + footerText,
    htmlBody: wrapHtml_(html + footerHtml)
  };
  if (SETTINGS.replyTo) opts.replyTo = SETTINGS.replyTo;
  MailApp.sendEmail(opts);
}

function sendConfirmation_(email, token) {
  var url = SETTINGS.linkBase + '/confirm/?t=' + encodeURIComponent(token);
  var opts = {
    to: email,
    subject: 'Please confirm your AI Pilipinas newsletter subscription',
    name: SETTINGS.orgName,
    body: 'Hi!\n\nPlease confirm your subscription to the AI Pilipinas newsletter:\n' + url +
          "\n\nIf you didn't sign up, ignore this email and you won't hear from us.",
    htmlBody: wrapHtml_('<p>Hi!</p><p>Please confirm your subscription to the AI Pilipinas newsletter.</p>' +
      '<p><a href="' + url + '" style="display:inline-block;background:#8B1A1A;color:#fff;padding:10px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Confirm subscription</a></p>' +
      "<p style=\"color:#6b5b4b;font-size:13px\">If you didn't sign up, ignore this email and you won't hear from us.</p>")
  };
  if (SETTINGS.replyTo) opts.replyTo = SETTINGS.replyTo;
  MailApp.sendEmail(opts);
}

// ---- Helpers ---------------------------------------------------------------------
function subscribersSheet_() {
  var s = SpreadsheetApp.getActive().getSheetByName(SHEET_SUBSCRIBERS);
  if (!s) throw new Error('Run Newsletter → Set up sheets first.');
  return s;
}
function logSheet_() { return SpreadsheetApp.getActive().getSheetByName(SHEET_LOG); }

function readIssue_() {
  var s = SpreadsheetApp.getActive().getSheetByName(SHEET_ISSUE);
  var v = s.getRange('B1:B4').getValues();
  return { id: String(v[0][0]).trim(), subject: String(v[1][0]).trim(), body: String(v[2][0]), testTo: String(v[3][0]).trim() };
}

function findRow_(sheet, email) {
  var n = sheet.getLastRow() - 1;
  if (n < 1) return 0;
  var vals = sheet.getRange(2, COL.email, n, 1).getValues();
  for (var i = 0; i < n; i++) if (String(vals[i][0]).toLowerCase() === email) return i + 2;
  return 0;
}
function findRowByToken_(sheet, token) {
  var n = sheet.getLastRow() - 1;
  if (n < 1) return 0;
  var vals = sheet.getRange(2, COL.token, n, 1).getValues();
  for (var i = 0; i < n; i++) if (String(vals[i][0]) === token) return i + 2;
  return 0;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function page_(title, text, linkUrl, linkText) {
  var html = '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + esc_(title) + '</title></head>' +
    '<body style="margin:0;background:#FDF6EC;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#2b1d14">' +
    '<div style="max-width:520px;margin:12vh auto;padding:32px;background:#fff;border-radius:14px;border-top:6px solid #8B1A1A;box-shadow:0 8px 24px rgba(60,20,10,.12);text-align:center">' +
    '<h1 style="color:#8B1A1A;font-size:24px;margin:0 0 12px">' + esc_(title) + '</h1>' +
    '<p style="line-height:1.6;margin:0 0 24px">' + esc_(text) + '</p>' +
    '<a href="' + linkUrl + '" target="_top" style="display:inline-block;background:#8B1A1A;color:#fff;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:bold">' + esc_(linkText) + '</a>' +
    '</div></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle(title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function wrapHtml_(inner) {
  return '<div style="max-width:600px;margin:0 auto;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#2b1d14">' +
    '<p style="margin:0 0 20px;font-weight:bold;color:#8B1A1A;font-size:18px">AI Pilipinas</p>' + inner + '</div>';
}

function textToHtml_(text) {
  return esc_(text).split(/\n{2,}/).map(function (para) {
    var p = para.replace(/\n/g, '<br>').replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#8B1A1A">$1</a>');
    return '<p>' + p + '</p>';
  }).join('');
}

function stripHtml_(s) { return String(s).replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, '').trim(); }

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
