# kaiser-new-appointment-notifications

Breakthrough alerts by Pushover for Kaiser appointment email while email notifications stay off.

## How it works

A Gmail filter tags the important emails. A small Google Apps Script checks for that tag every minute and sends an alert through Pushover that repeats until you acknowledge it.

## Setup

**Pushover:** install the app (free 30 day trial). On pushover.net, copy your user key and create an application to get an app token.

**Gmail filter:** search for the Kaiser emails (e.g. from:kp.org) → Create filter → Apply the label kaiser-new-appointment.

**Script:** at script.google.com, create a new project and paste in the Code.gs.

In Project Settings → Script Properties, add PUSHOVER_APP_TOKEN and PUSHOVER_USER_KEY.

**Test:** select testAlert → Run, and approve the permissions.

**Deploy:** Triggers → Add Trigger → checkLabel, Time-driven, Every minute.

**Final Test:** To try it out, add the label to any email by hand. You should get an alert within a minute.
