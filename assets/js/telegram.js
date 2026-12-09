/*
  DISABLED.
  This file used to attach a second "submit" handler to #contactForm and contained a
  Telegram bot token in plain text. That caused duplicate / conflicting submissions and
  exposed a private secret in public frontend code. It is no longer loaded by index.html.
  If you want Telegram alerts, send them from a server-side function, never from the browser.
*/
