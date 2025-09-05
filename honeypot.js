/**
 * Honeypot Anti-Spam Demo
 * ------------------------
 * - Detects spam bots filling hidden "honeypot" field.
 * - Returns fake success for bots (to avoid adaptation).
 * - Simulates async server request with random delay.
 * - Logs detection in console for demonstration.
 *
 * Extra: Bot Simulation
 * - simulateBot() mimics an automated spam bot.
 * - It fills ALL form fields including the hidden honeypot.
 * - You can trigger it manually in the browser console:
 *      > simulateBot()
 * - Useful for demo GIFs: compare human vs bot submission.
 */

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const honeypot = this.querySelector("[name=honeypot]").value;
  const name = this.querySelector("[name=name]").value;
  const email = this.querySelector("[name=email]").value;
  const message = this.querySelector("[name=message]").value;

  // Simulate server delay (500ms - 1500ms)
  const delay = Math.floor(Math.random() * 1000) + 500;

  setTimeout(() => {
    if (honeypot) {
      // 🚫 Spam detected
      console.warn("%cSpam detected 🚨", "color:red;font-weight:bold;", { email });

      // Fake success response (bot thinks it's valid)
      alert("✅ Form submitted successfully");
    } else {
      // ✅ Real valid submission (demo = just log it)
      console.log("%cValid submission received ✅", "color:green;font-weight:bold;", { name, email, message });
      alert("✅ Form submitted successfully (real)");
    }
  }, delay);
});

/* ===========================================================
   BOT SIMULATION
   =========================================================== */

/**
 * Simulates an automated bot filling and submitting the form.
 * - Sets values for all fields (including the honeypot).
 * - Dispatches a "submit" event programmatically.
 * - Triggers the honeypot detection flow (fake success).
 *
 * Usage:
 *   In browser DevTools console, run:
 *      > simulateBot()
 */
function simulateBot() {
  const form = document.getElementById("contact-form");

  form.querySelector("[name=name]").value = "Bot 3000";
  form.querySelector("[name=email]").value = "bot@spam.com";
  form.querySelector("[name=message]").value = "Buy cheap stuff!!!";
  form.querySelector("[name=honeypot]").value = "I should not be filled";

  form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
}

// Make it available in console
window.simulateBot = simulateBot;
