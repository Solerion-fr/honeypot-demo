## 🤖 Simulate a Bot

![Honeypot Demo](demo.gif)

This demo includes a **built-in bot simulation** to showcase how the honeypot works.

### How it works
- The function `simulateBot()` mimics an automated spam bot.
- It fills **all form fields**, including the hidden honeypot field.
- The form is then submitted programmatically.
- The honeypot detection triggers, but the bot receives a **fake success** response (while the console logs a spam warning).

### Usage
1. Open `index.html` in your browser.
2. Open **DevTools → Console** (F12).
3. Run:
   ```js
   simulateBot()
