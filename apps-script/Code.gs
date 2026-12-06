/**
 * Shriya & Pratyaksh wedding site: the whole backend.
 *
 * Lives inside the Google Sheet (Extensions > Apps Script). It
 *   - saves and updates RSVPs sent by the site          (doPost)
 *   - serves the schedule from the Events tab           (doGet ?action=events)
 *   - handles unsubscribes                              (doGet ?action=unsub)
 *   - sends confirmation, reminder, nudge and change emails
 *
 * First time: run setup() once from the editor, then deploy as a web app
 * (Execute as: Me, Who has access: Anyone). See README.md.
 */

var SETTINGS = {
  SITE_URL: 'https://samaysalunke.github.io/shriya-pratyaksh/',
  COUPLE: 'Shriya & Pratyaksh',
  TIMEZONE: 'Asia/Kolkata',
  MAX_NEW_REPLIES_PER_HOUR: 60,   // abuse cap on brand new rows
  DAILY_EMAIL_BUDGET: 90,         // free Gmail allows 100 recipients a day
  NUDGE_DAYS_BEFORE: 10,          // maybe nudge, days before the first function
  REMINDER_HOUR: 18               // evening run, India time
};

var TABS = { EVENTS: 'Events', REPLIES: 'Replies', LOG: 'Replies log', EMAIL: 'Email log', SUMMARY: 'Summary' };

var EVENT_HEAD = ['id', 'name', 'date', 'time', 'venue', 'address', 'map link', 'dress code', 'side', 'tentative', 'description'];
var REPLY_HEAD = ['name', 'phone', 'email', 'reminders', 'reply', 'guests', 'side', 'functions', 'note', 'first reply', 'latest reply', 'unsubscribe token'];
var LOG_HEAD = ['time', 'name', 'phone', 'email', 'reminders', 'reply', 'guests', 'side', 'functions', 'note'];
var EMAIL_HEAD = ['time', 'phone', 'email', 'type', 'key', 'status'];

// Replies columns, zero-based
var R = { NAME: 0, PHONE: 1, EMAIL: 2, REMIND: 3, REPLY: 4, GUESTS: 5, SIDE: 6, FUNCS: 7, NOTE: 8, FIRST: 9, LATEST: 10, TOKEN: 11 };

/* ------------------------------------------------------------------ */
/* Web app                                                             */
/* ------------------------------------------------------------------ */

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'events') return json_({ ok: true, events: readEvents_() });
  if (p.action === 'unsub') return unsubPage_(String(p.token || ''));
  return json_({ ok: true });
}

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'invalid' });
  }
  // Hidden field. A person never fills it in, so say "ok" and save nothing.
  if (data && data.website) return json_({ ok: true });

  var reply = cleanReply_(data);
  if (!reply) return json_({ ok: false, error: 'invalid' });

  var saved;
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return json_({ ok: false, error: 'busy' });
  }
  try {
    saved = saveReply_(reply);
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || 'save-failed') });
  } finally {
    lock.releaseLock();
  }

  // A confirmation that cannot be sent never blocks saving the reply.
  try { sendConfirmation_(saved); } catch (err) { console.error('confirmation failed: ' + err); }

  // Never return guest data to the site.
  return json_({ ok: true });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ------------------------------------------------------------------ */
/* Replies                                                             */
/* ------------------------------------------------------------------ */

/** One stored format for every phone number. Assumes +91 with no country code. */
function normalisePhone_(raw) {
  var s = String(raw || '').trim();
  var plus = s.charAt(0) === '+';
  var digits = s.replace(/\D/g, '');
  if (!plus && digits.indexOf('00') === 0) { plus = true; digits = digits.slice(2); }
  if (digits.length < 8 || digits.length > 15) return '';
  if (plus) return '+' + digits;
  digits = digits.replace(/^0+/, '');
  if (digits.length === 12 && digits.indexOf('91') === 0) return '+' + digits;
  return '+91' + digits;
}

function cleanReply_(d) {
  if (!d || typeof d !== 'object') return null;
  var text = function (v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max); };
  var name = text(d.name, 80);
  var phone = normalisePhone_(d.phone);
  var reply = String(d.reply || '').toLowerCase();
  if (name.length < 2 || !phone || ['yes', 'maybe', 'no'].indexOf(reply) < 0) return null;

  var email = text(d.email, 120).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) email = '';

  var coming = reply !== 'no';
  var guests = coming ? Math.max(1, Math.min(15, parseInt(d.guests, 10) || 1)) : 0;
  var side = coming && ['bride', 'groom', 'both'].indexOf(d.side) >= 0 ? d.side : '';

  var known = readEvents_().map(function (ev) { return ev.id; });
  var funcs = [];
  if (coming && Array.isArray(d.functions)) {
    d.functions.forEach(function (id) {
      id = String(id);
      if (known.indexOf(id) >= 0 && funcs.indexOf(id) < 0) funcs.push(id);
    });
  }
  // A leading =, +, - or @ would be read as a formula by the sheet.
  var safe = function (v) { return /^[=+\-@]/.test(v) ? "'" + v : v; };

  return {
    name: safe(name), phone: phone, email: email,
    remind: !!d.remind && !!email,
    reply: reply, guests: guests, side: side, functions: funcs,
    note: safe(String(d.note == null ? '' : d.note).trim().slice(0, 600))
  };
}

/** Writes the reply. Call only while holding the script lock. */
function saveReply_(r) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(TABS.REPLIES);
  var log = ss.getSheetByName(TABS.LOG);
  var now = new Date();
  var rows = sheet.getDataRange().getValues();

  var at = -1, newInHour = 0;
  for (var i = 1; i < rows.length; i++) {
    if (normalisePhone_(rows[i][R.PHONE]) === r.phone) at = i;
    var first = rows[i][R.FIRST];
    if (first instanceof Date && now.getTime() - first.getTime() < 3600000) newInHour++;
  }
  if (at < 0 && newInHour >= SETTINGS.MAX_NEW_REPLIES_PER_HOUR) throw new Error('too-many');

  var remind = r.remind ? 'yes' : 'no';
  var funcs = r.functions.join(',');
  var token, firstAt;
  if (at >= 0) {
    firstAt = rows[at][R.FIRST] || now;
    token = rows[at][R.TOKEN] || Utilities.getUuid();
  } else {
    firstAt = now;
    token = Utilities.getUuid();
  }
  var row = [r.name, r.phone, r.email, remind, r.reply, r.guests, r.side, funcs, r.note, firstAt, now, token];
  if (at >= 0) sheet.getRange(at + 1, 1, 1, row.length).setValues([row]);
  else sheet.appendRow(row);

  // The log is never overwritten, so a reply changed by mistake can be recovered.
  log.appendRow([now, r.name, r.phone, r.email, remind, r.reply, r.guests, r.side, funcs, r.note]);

  return { name: r.name, phone: r.phone, email: r.email, remind: r.remind, reply: r.reply, guests: r.guests, functions: r.functions, token: token, updated: at >= 0 };
}

function readReplies_() {
  var rows = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.REPLIES).getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var x = rows[i];
    if (!x[R.PHONE]) continue;
    out.push({
      row: i + 1, name: String(x[R.NAME]), phone: String(x[R.PHONE]), email: String(x[R.EMAIL] || '').trim(),
      remind: String(x[R.REMIND]).toLowerCase() === 'yes', reply: String(x[R.REPLY]).toLowerCase(),
      guests: Number(x[R.GUESTS]) || 0,
      functions: String(x[R.FUNCS] || '').split(',').map(function (s) { return s.trim(); }).filter(String),
      token: String(x[R.TOKEN] || '')
    });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

function readEvents_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tz = SETTINGS.TIMEZONE;
  var rows = ss.getSheetByName(TABS.EVENTS).getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var x = rows[i];
    var id = String(x[0] || '').trim();
    if (!id || !String(x[1] || '').trim()) continue;
    var date = x[2] instanceof Date ? Utilities.formatDate(x[2], tz, 'yyyy-MM-dd') : String(x[2] || '').trim();
    var time = x[3] instanceof Date ? Utilities.formatDate(x[3], tz, 'h:mm a') : String(x[3] || '').trim();
    var side = String(x[8] || '').toLowerCase().trim();
    out.push({
      id: id, name: String(x[1]).trim(), date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '', time: time,
      venue: String(x[4] || '').trim(), address: String(x[5] || '').trim(), map: String(x[6] || '').trim(),
      dress: String(x[7] || '').trim(), side: side === 'bride' || side === 'groom' ? side : 'all',
      tentative: x[9] === true || /^(true|yes|y|1)$/i.test(String(x[9] || '').trim()),
      description: String(x[10] || '').trim()
    });
  }
  return out;
}

/** A function gets reminders only with a confirmed date, time and venue. */
function isConfirmed_(ev) { return !!(ev.date && ev.time && ev.venue && !ev.tentative); }

function eventTitle_(ev) {
  return ev.side === 'bride' ? ev.name + " (bride's side)" : ev.side === 'groom' ? ev.name + " (groom's side)" : ev.name;
}

function mapLink_(ev) {
  if (ev.map) return ev.map;
  if (!ev.venue || !ev.address) return '';
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ev.venue + ', ' + ev.address);
}

/* ------------------------------------------------------------------ */
/* Emails                                                              */
/* ------------------------------------------------------------------ */

function webAppUrl_() {
  return PropertiesService.getScriptProperties().getProperty('WEBAPP_URL') || ScriptApp.getService().getUrl() || '';
}

function emailLogKeys_() {
  var rows = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.EMAIL).getDataRange().getValues();
  var keys = {};
  for (var i = 1; i < rows.length; i++) if (rows[i][5] === 'sent') keys[rows[i][1] + '|' + rows[i][4]] = true;
  return keys;
}

function logEmail_(guest, type, key, status) {
  SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.EMAIL).appendRow([new Date(), guest.phone, guest.email, type, key, status]);
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Sends one email. lines: array of strings, or {label, url} for a link. */
function send_(guest, subject, lines, withUnsub) {
  var unsub = withUnsub && guest.token && webAppUrl_() ? webAppUrl_() + '?action=unsub&token=' + encodeURIComponent(guest.token) : '';
  var text = [], html = [];
  lines.forEach(function (l) {
    if (l && l.url) { text.push(l.label + ': ' + l.url); html.push('<p><a href="' + esc_(l.url) + '" style="color:#8e1422">' + esc_(l.label) + '</a></p>'); }
    else if (l && l.heading) { text.push('', l.heading); html.push('<p style="margin:18px 0 2px;font-weight:bold;font-size:17px">' + esc_(l.heading) + '</p>'); }
    else { text.push(String(l)); html.push(l === '' ? '' : '<p style="margin:2px 0">' + esc_(l) + '</p>'); }
  });
  if (unsub) {
    text.push('', 'Stop reminder emails: ' + unsub);
    html.push('<p style="margin-top:28px;font-size:13px;color:#7a6a5a">You are getting this because you asked for reminders on the wedding site. <a href="' + esc_(unsub) + '" style="color:#7a6a5a">Stop reminder emails</a></p>');
  }
  MailApp.sendEmail({
    to: guest.email, subject: subject, name: SETTINGS.COUPLE,
    body: text.join('\n'),
    htmlBody: '<div style="font-family:Georgia,serif;font-size:16px;line-height:1.5;color:#3a0911;max-width:520px">' + html.join('') + '</div>'
  });
}

function eventLines_(ev) {
  var out = [{ heading: eventTitle_(ev) }, ev.time, ev.venue + (ev.address ? ', ' + ev.address : '')];
  if (ev.dress) out.push('Dress code: ' + ev.dress);
  var m = mapLink_(ev);
  if (m) out.push({ label: 'Open in Maps', url: m });
  return out;
}

function prettyDate_(ymd) {
  var p = ymd.split('-');
  return Utilities.formatDate(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 6)), SETTINGS.TIMEZONE, 'EEEE, d MMMM');
}

function todayYmd_(offsetDays) {
  return Utilities.formatDate(new Date(Date.now() + (offsetDays || 0) * 86400000), SETTINGS.TIMEZONE, 'yyyy-MM-dd');
}

function wantsReminders_(g) { return g.email && g.remind && (g.reply === 'yes' || g.reply === 'maybe'); }

/** Guests due a reminder for the functions on one date, not yet sent. */
function remindersDue_(date, events, guests, sent) {
  var ids = events.filter(function (ev) { return ev.date === date && isConfirmed_(ev); });
  if (!ids.length) return [];
  var out = [];
  guests.forEach(function (g) {
    if (!wantsReminders_(g) || sent[g.phone + '|reminder:' + date]) return;
    var mine = ids.filter(function (ev) { return g.functions.indexOf(ev.id) >= 0; });
    if (mine.length) out.push({ guest: g, events: mine });
  });
  return out;
}

function sendConfirmation_(saved) {
  if (!saved.email) return;
  // Reminders take priority: keep enough of today's quota for tonight's run.
  var events = readEvents_();
  var reserve = remindersDue_(todayYmd_(1), events, readReplies_(), emailLogKeys_()).length;
  if (MailApp.getRemainingDailyQuota() - 1 < reserve) { logEmail_(saved, 'confirmation', 'confirmation', 'skipped: quota'); return; }

  var first = saved.name.split(' ')[0];
  var lines = ['Dear ' + first + ',', ''];
  if (saved.reply === 'yes') lines.push('Your reply is in: yes, for ' + saved.guests + (saved.guests === 1 ? ' guest.' : ' guests.') + ' We are so glad you are coming.');
  else if (saved.reply === 'maybe') lines.push('We have you down as a maybe, for ' + saved.guests + (saved.guests === 1 ? ' guest.' : ' guests.') + ' Please confirm when you know.');
  else lines.push("We have noted that you can't make it. We will miss you.");
  if (saved.reply !== 'no') {
    var mine = events.filter(function (ev) { return saved.functions.indexOf(ev.id) >= 0; });
    if (mine.length) {
      lines.push({ heading: 'Functions you picked' });
      mine.forEach(function (ev) { lines.push(eventTitle_(ev) + (ev.date ? ', ' + prettyDate_(ev.date) : ', date soon') + (ev.time ? ', ' + ev.time : '')); });
    }
  }
  lines.push('', { label: 'Change your reply', url: SETTINGS.SITE_URL + '#rsvp' }, 'Use the same phone number and your reply is updated.', '', 'With love,', SETTINGS.COUPLE);
  send_(saved, 'Your RSVP for ' + SETTINGS.COUPLE, lines, saved.remind);
  logEmail_(saved, 'confirmation', 'confirmation', 'sent');
}

/** Runs every evening on a timer. One email per guest per evening. */
function eveningRun() {
  var events = readEvents_();
  var guests = readReplies_();
  var sent = emailLogKeys_();
  var budget = function () { return MailApp.getRemainingDailyQuota(); };

  var sendReminder = function (item, date) {
    var lines = ['Dear ' + item.guest.name.split(' ')[0] + ',', '', 'A reminder for ' + prettyDate_(date) + '.'];
    item.events.forEach(function (ev) { lines = lines.concat(eventLines_(ev)); });
    lines.push('', { label: 'See all the functions', url: SETTINGS.SITE_URL + '#schedule' }, '', 'See you there,', SETTINGS.COUPLE);
    var subject = item.events.length === 1 ? eventTitle_(item.events[0]) + ', ' + prettyDate_(date) : 'Your functions on ' + prettyDate_(date);
    send_(item.guest, subject, lines, true);
    logEmail_(item.guest, 'reminder', 'reminder:' + date, 'sent');
    sent[item.guest.phone + '|reminder:' + date] = true;
  };

  // 1. Tomorrow's functions.
  var tomorrow = todayYmd_(1);
  var due = remindersDue_(tomorrow, events, guests, sent);
  for (var i = 0; i < due.length && budget() > 0; i++) sendReminder(due[i], tomorrow);

  // 2. If the day after is too big for one evening, start it tonight.
  var dayAfter = todayYmd_(2);
  var next = remindersDue_(dayAfter, events, guests, sent);
  var early = next.length - SETTINGS.DAILY_EMAIL_BUDGET;
  for (var j = 0; j < early && budget() > 0; j++) sendReminder(next[j], dayAfter);

  // 3. The maybe nudge, once, about ten days before the first function.
  var dated = events.filter(isConfirmed_).map(function (ev) { return ev.date; }).sort();
  if (dated.length) {
    var p = dated[0].split('-');
    var firstDay = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var q = todayYmd_(0).split('-');
    var daysLeft = Math.round((firstDay - Date.UTC(+q[0], +q[1] - 1, +q[2])) / 86400000);
    if (daysLeft <= SETTINGS.NUDGE_DAYS_BEFORE && daysLeft >= SETTINGS.NUDGE_DAYS_BEFORE - 3) {
      guests.forEach(function (g) {
        if (g.reply !== 'maybe' || !wantsReminders_(g) || sent[g.phone + '|nudge'] || budget() <= 0) return;
        send_(g, 'Will you be joining us?', ['Dear ' + g.name.split(' ')[0] + ',', '',
          'You told us maybe. The first function is ' + (daysLeft === 1 ? 'tomorrow' : 'in ' + daysLeft + ' days') + ', and it would help the families to know.',
          '', { label: 'Confirm your reply', url: SETTINGS.SITE_URL + '#rsvp' }, 'Use the same phone number and your reply is updated.', '', 'With love,', SETTINGS.COUPLE], true);
        logEmail_(g, 'nudge', 'nudge', 'sent');
        sent[g.phone + '|nudge'] = true;
      });
    }
  }
}

/* ------------------------------------------------------------------ */
/* Unsubscribe                                                         */
/* ------------------------------------------------------------------ */

/** A page with a confirm button, because mail scanners open links on their own. */
function unsubPage_(token) {
  var t = HtmlService.createTemplate(
    '<!DOCTYPE html><html><head><base target="_top"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#3a0911;color:#f9eedb;font:17px/1.5 Georgia,serif;text-align:center}' +
    'main{padding:24px;max-width:26em}h1{font-size:28px;margin:0 0 8px}button{font:inherit;font-weight:bold;min-height:56px;padding:0 28px;border:0;border-radius:10px;background:#f4bb47;color:#3a0911;margin-top:18px}</style></head>' +
    '<body><main id="m"><h1>Stop reminder emails?</h1><p>You will still be on the guest list. Only the emails stop.</p>' +
    '<button id="b">Yes, stop the emails</button></main><script>' +
    'var token = <?= token ?>;' +
    'document.getElementById("b").onclick = function () { this.disabled = true; this.textContent = "One moment…";' +
    ' google.script.run.withSuccessHandler(function (ok) { document.getElementById("m").innerHTML = ok ? "<h1>Done</h1><p>You will not get more reminder emails from us.</p>" : "<h1>That link has expired</h1><p>Please reply to any of our emails and we will take you off the list.</p>"; })' +
    '.withFailureHandler(function () { document.getElementById("m").innerHTML = "<h1>Something went wrong</h1><p>Please try the link again in a minute.</p>"; }).unsubscribe(token); };' +
    '</script></body></html>');
  t.token = token;
  return t.evaluate().setTitle('Reminder emails');
}

/** Called from the unsubscribe page. */
function unsubscribe(token) {
  token = String(token || '');
  if (token.length < 10) return false;
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.REPLIES);
    var rows = sheet.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][R.TOKEN]) === token) {
        sheet.getRange(i + 1, R.REMIND + 1, 1, 1).setValues([['no']]);
        return true;
      }
    }
    return false;
  } finally {
    lock.releaseLock();
  }
}

/* ------------------------------------------------------------------ */
/* Sheet menu                                                          */
/* ------------------------------------------------------------------ */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Wedding')
    .addItem('Send a change notice…', 'changeNotice')
    .addItem('Send me a test of every email', 'testEmails')
    .addSeparator()
    .addItem('Run tonight\'s reminders now', 'eveningRun')
    .addItem('Set up tabs and timer', 'setup')
    .addToUi();
}

/** Tells the guests of one function what changed. Sent by hand. */
function changeNotice() {
  var ui = SpreadsheetApp.getUi();
  var events = readEvents_();
  var list = events.map(function (ev) { return ev.id + '  (' + eventTitle_(ev) + ')'; }).join('\n');
  var a = ui.prompt('Change notice', 'Which function changed? Type its id:\n\n' + list, ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  var id = a.getResponseText().trim();
  var ev = events.filter(function (x) { return x.id === id; })[0];
  if (!ev) { ui.alert('No function has the id "' + id + '".'); return; }
  var b = ui.prompt('Change notice', 'What changed? One or two plain sentences. The new time, venue and map link are added for you.', ui.ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() !== ui.Button.OK) return;
  var what = b.getResponseText().trim();
  if (!what) { ui.alert('Nothing sent: the message was empty.'); return; }

  var to = readReplies_().filter(function (g) { return wantsReminders_(g) && g.functions.indexOf(id) >= 0; });
  var left = MailApp.getRemainingDailyQuota();
  if (!to.length) { ui.alert('Nobody with reminders on has ticked this function.'); return; }
  if (to.length > left) { ui.alert(to.length + ' guests need this notice but only ' + left + ' emails are left today. Nothing was sent. Try tomorrow morning, or send a WhatsApp broadcast.'); return; }
  var ok = ui.alert('Send to ' + to.length + ' guests?', '"' + what + '"', ui.ButtonSet.OK_CANCEL);
  if (ok !== ui.Button.OK) return;

  var key = 'change:' + id + ':' + Date.now();
  to.forEach(function (g) {
    var lines = ['Dear ' + g.name.split(' ')[0] + ',', '', 'A change to ' + eventTitle_(ev) + ':', what];
    if (ev.date) lines.push({ heading: prettyDate_(ev.date) });
    if (ev.time) lines.push(ev.time);
    if (ev.venue) lines.push(ev.venue + (ev.address ? ', ' + ev.address : ''));
    var m = mapLink_(ev);
    if (m) lines.push({ label: 'Open in Maps', url: m });
    lines.push('', 'With love,', SETTINGS.COUPLE);
    send_(g, 'Change: ' + eventTitle_(ev), lines, true);
    logEmail_(g, 'change', key, 'sent');
  });
  ui.alert('Sent to ' + to.length + ' guests.');
}

/** Sends one of each email to the account that owns the sheet. */
function testEmails() {
  var me = Session.getEffectiveUser().getEmail();
  var events = readEvents_();
  var ev = events.filter(isConfirmed_)[0] || events[0];
  var guest = { name: 'Test Guest', phone: '+910000000000', email: me, token: 'test-token-not-real', remind: true };
  send_(guest, '[Test] Your RSVP for ' + SETTINGS.COUPLE, ['Dear Test,', '', 'Your reply is in: yes, for 2 guests.', { heading: 'Functions you picked' }, eventTitle_(ev), '', { label: 'Change your reply', url: SETTINGS.SITE_URL + '#rsvp' }], true);
  send_(guest, '[Test] ' + eventTitle_(ev), ['Dear Test,', '', 'A reminder for tomorrow.'].concat(eventLines_(ev)), true);
  send_(guest, '[Test] Will you be joining us?', ['Dear Test,', '', 'You told us maybe.', { label: 'Confirm your reply', url: SETTINGS.SITE_URL + '#rsvp' }], true);
  SpreadsheetApp.getUi().alert('Three test emails sent to ' + me + '. ' + MailApp.getRemainingDailyQuota() + ' emails left today.');
}

/* ------------------------------------------------------------------ */
/* One-time setup                                                      */
/* ------------------------------------------------------------------ */

/** Creates the tabs, headings, starting schedule, summary and evening timer. Safe to run again. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(SETTINGS.TIMEZONE);

  var tab = function (name, head) {
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (head && sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    return sh;
  };

  var ev = tab(TABS.EVENTS, EVENT_HEAD);
  ev.getRange('C:D').setNumberFormat('@');           // date and time stay as typed
  if (ev.getLastRow() === 1) {
    var seed = [
      ['sagan', 'Sagan & Engagement', '2027-01-19', '4:00 PM', 'Western Court', 'Janpath, New Delhi', '', '', 'all', false, 'Where it all becomes official: the sagan, and the rings.'],
      ['mehendi-cocktail', "Shriya's Mehendi & Cocktail", '2027-01-21', '7:00 PM onwards', 'Clay Inn Banquets & Hotels', 'A-331, Meera Bagh Ring Road, Paschim Vihar, Delhi-110087', '', '', 'all', false, 'Henna, music and a long evening of dancing.'],
      ['haldi-bride', 'Haldi', '2027-01-22', '', '', '', '', '', 'bride', false, 'Turmeric, blessings and a fair amount of mischief.'],
      ['haldi-groom', 'Haldi', '2027-01-22', '', '', '', '', '', 'groom', true, 'Turmeric, blessings and a fair amount of mischief.'],
      ['chura', 'Chura ceremony', '2027-01-23', '', '', '', '', '', 'bride', false, "The bride's red and ivory bangles, given by her mama."],
      ['janeu', 'Janeu & rituals', '2027-01-23', '', '', '', '', '', 'groom', false, 'The sacred thread ceremony, before the barat sets out.'],
      ['wedding', 'The Wedding', '2027-01-23', 'Reception of barat 8:00 PM, dinner 8:30 PM', 'Wedding Opera', 'Lawrence Road, near Britannia Chowk, Delhi', '', '', 'all', false, 'The barat arrives, the varmala, and dinner together.'],
      ['phere', 'Phere & Vidai', '2027-01-24', 'Early morning', 'From home', '', '', '', 'all', false, 'Taaron ki chhaon mein: the pheras and the doli, under the stars.'],
      ['mehendi-groom', 'Mehendi', '', '', '', '', '', '', 'groom', false, "Henna and songs at the groom's home."]
    ];
    ev.getRange(2, 1, seed.length, EVENT_HEAD.length).setValues(seed);
  }

  var rep = tab(TABS.REPLIES, REPLY_HEAD);
  rep.getRange('B:B').setNumberFormat('@');          // phone numbers are text, not sums
  rep.getRange('J:K').setNumberFormat('d mmm yyyy, h:mm am/pm');
  if (!rep.getFilter()) rep.getRange(1, 1, rep.getMaxRows(), REPLY_HEAD.length).createFilter();

  var log = tab(TABS.LOG, LOG_HEAD);
  log.getRange('C:C').setNumberFormat('@');
  log.getRange('A:A').setNumberFormat('d mmm yyyy, h:mm am/pm');
  var mail = tab(TABS.EMAIL, EMAIL_HEAD);
  mail.getRange('B:B').setNumberFormat('@');
  mail.getRange('A:A').setNumberFormat('d mmm yyyy, h:mm am/pm');

  buildSummary_(tab(TABS.SUMMARY, null));

  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);

  // One evening timer, never two.
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'eveningRun') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('eveningRun').timeBased().everyDays(1).atHour(SETTINGS.REMINDER_HOUR).inTimezone(SETTINGS.TIMEZONE).create();
}

function buildSummary_(sh) {
  sh.clear();
  var rep = "'" + TABS.REPLIES + "'!", ev = "'" + TABS.EVENTS + "'!";
  sh.getRange('A1:C1').setValues([['Replies', 'People who replied', 'Guests']]).setFontWeight('bold');
  sh.getRange('A2:C6').setFormulas([
    ['="Yes"', '=COUNTIF(' + rep + 'E2:E,"yes")', '=SUMIF(' + rep + 'E2:E,"yes",' + rep + 'F2:F)'],
    ['="Maybe"', '=COUNTIF(' + rep + 'E2:E,"maybe")', '=SUMIF(' + rep + 'E2:E,"maybe",' + rep + 'F2:F)'],
    ['="No"', '=COUNTIF(' + rep + 'E2:E,"no")', '=""'],
    ['="Total guests expected (yes only)"', '=""', '=C2'],
    ['="If every maybe comes"', '=""', '=C2+C3']
  ]);
  sh.getRange('A8:H8').setValues([['Function id', 'Function', 'Date', "Yes: bride's side", "Yes: groom's side", 'Yes: both or not said', 'Yes: total', 'Maybe: total']]).setFontWeight('bold');
  var rows = [];
  var cond = function (r, reply, side) {
    var base = 'ISNUMBER(SEARCH(","&$A' + r + '&",",","&' + rep + '$H$2:$H$2000&","))*(' + rep + '$E$2:$E$2000="' + reply + '")';
    if (side === 'other') base += '*(' + rep + '$G$2:$G$2000<>"bride")*(' + rep + '$G$2:$G$2000<>"groom")';
    else if (side) base += '*(' + rep + '$G$2:$G$2000="' + side + '")';
    return '=IF($A' + r + '="","",SUMPRODUCT(' + base + '*' + rep + '$F$2:$F$2000))';
  };
  for (var r = 9; r < 39; r++) {
    var n = r - 7;
    rows.push([
      '=IFERROR(IF(INDEX(' + ev + 'A:A,' + n + ')="","",INDEX(' + ev + 'A:A,' + n + ')),"")',
      '=IF($A' + r + '="","",INDEX(' + ev + 'B:B,' + n + ')&IF(INDEX(' + ev + 'I:I,' + n + ')="bride"," (bride\'s side)",IF(INDEX(' + ev + 'I:I,' + n + ')="groom"," (groom\'s side)","")))',
      '=IF($A' + r + '="","",INDEX(' + ev + 'C:C,' + n + '))',
      cond(r, 'yes', 'bride'), cond(r, 'yes', 'groom'), cond(r, 'yes', 'other'), cond(r, 'yes', ''), cond(r, 'maybe', '')
    ]);
  }
  sh.getRange(9, 1, rows.length, 8).setFormulas(rows);
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 250);
  sh.setColumnWidth(2, 260);
}
