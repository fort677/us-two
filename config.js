/* Us Two — settings for the GitHub Pages version.
   Step 1: paste your Firebase web app settings below
           (Firebase console → Project settings → Your apps → Web app → "SDK setup and configuration" → Config).
   Step 2: put the two email addresses that are allowed in (yours and his), in lowercase.
   These values are safe to publish: the database is protected by the rules in firestore.rules. */
window.US_CONFIG = {
  firebase: {
    apiKey: "PASTE_YOUR_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project",
    storageBucket: "your-project.firebasestorage.app",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
  },
  allowed: ["you@example.com", "him@example.com"]
};
