// Gmail filter puts critical emails in the "kaiser-new-appointment" label.
// Every minute (time-driven trigger): alert via Pushover, then clear the label.
// If the alert fails, fetch() throws, the label stays, and the next run retries.

const LABEL = 'kaiser-new-appointment';

function checkLabel() {
  const label = GmailApp.getUserLabelByName(LABEL);
  for (const thread of label.getThreads()) {
    const msg = thread.getMessages().pop(); // newest message
    push(`🚨 Kaiser: ${msg.getSubject()}`, msg.getPlainBody().slice(0, 500) || '(no text)', thread.getPermalink());
    thread.removeLabel(label);
  }
}

function testAlert() {
  push('🚨 Test alert', 'Tap Acknowledge to stop it repeating.', 'https://mail.google.com');
}

// Emergency priority: repeats every 60s for up to 30 min until acknowledged.
function push(title, message, url) {
  const keys = PropertiesService.getScriptProperties().getProperties();
  UrlFetchApp.fetch('https://api.pushover.net/1/messages.json', {
    method: 'post',
    payload: {
      token: keys.PUSHOVER_APP_TOKEN,
      user: keys.PUSHOVER_USER_KEY,
      title, message, url,
      priority: '2', retry: '60', expire: '1800',
    },
  });
}
