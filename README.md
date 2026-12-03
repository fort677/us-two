# Us Two

A private little app for two, with 7 themes to choose from: moods, a question of the day, love letters, a love jar, songs, photo memories, 6 games, reminders and date ideas.

It runs for free on **GitHub Pages** (the website) with **Firebase** (the shared database and sign-in). Setup takes about 20 minutes and you only do it once.

---

## Part 1: Firebase (the shared database)

1. Go to **console.firebase.google.com** and sign in with a Google account.
2. Click **Create a project**. Name it something like `us-two`. You can turn Google Analytics off. Click **Create**.
3. **Add a web app:** on the project home page, click the **`</>`** (Web) icon. Give it a nickname such as `us-two-web`. Leave "Firebase Hosting" unticked. Click **Register app**.
4. Firebase now shows a block of code containing `const firebaseConfig = { ... }`. Copy the values inside the braces (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
5. Open **`config.js`** from this folder and paste each value in place of the matching placeholder. Then replace the two emails in `allowed` with **your email and his**, in lowercase.
6. **Turn on sign-in:** in the left menu go to **Build → Authentication → Get started**. Then go to **Sign-in method** and enable:
   - **Google**: pick a support email, then Save.
   - **Email/Password**: switch on the first toggle, then Save.
7. **Create the database:** go to **Build → Firestore Database → Create database**.
   - Pick a location (for Nigeria, `europe-west` is a good choice). You can't change it later.
   - Choose **Start in production mode**, then Create.
8. **Lock it to just you two:** open the **Rules** tab of Firestore. Delete everything there and paste in the contents of **`firestore.rules`**. Change the two emails to yours and his (the same ones you put in `config.js`), then click **Publish**.

## Part 2: GitHub Pages (the website)

1. Sign in at **github.com** (create a free account if you need one).
2. Click **+ → New repository**. Name it, for example, `us-two`. Set it to **Public**: free GitHub Pages needs a public repo, and your data stays private because of the Firebase rules. Click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in **every file from this folder**: `index.html`, `app.js`, `skins.js`, `config.js` (the one you edited), `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `firestore.rules` and `README.md`. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then click **Save**.
5. After a minute or two, the page shows your link, for example `https://yourname.github.io/us-two/`.

## Part 3: Let the website use Firebase sign-in

1. Back in Firebase, go to **Authentication → Settings → Authorized domains → Add domain**.
2. Add `yourname.github.io` (your GitHub username, no `https://` and no `/us-two`).

## Part 4: Start using it

1. Open your link and sign in (Google, or email and password).
2. Send him the link so he can sign in too. If he opens it from WhatsApp or Instagram, Google sign-in may be blocked inside those apps. He can use **email + Create account** instead, or tap ⋮ → **Open in Chrome**.
3. **Put it on your home screen** so it works like an app:
   - iPhone (Safari): Share → **Add to Home Screen**.
   - Android (Chrome): ⋮ → **Add to Home screen** (or **Install app**).
4. In the **Us** tab, tap **Turn on notifications** on each phone.

> Do steps 1–2 soon after setup. Only the two emails in your rules can get in, but whoever registers an email first owns that account.

---

## Good to know

- **Cost:** Firebase's free plan is far more than two people need. You never need to add a card.
- **Notifications:** these arrive while the app is open or was recently open in the background. If the phone has fully closed the app, they won't come through. That would need a paid server.
- **Photos** are shrunk before saving so the database stays small and fast on mobile data.
- **Changing something later:** edit the file on GitHub (open it → pencil icon → Commit). The site updates within a minute or two.
- **The `apiKey` in config.js is not a password.** It is meant to be public. Your data is protected by the rules in step 8.

## Files

| File | What it is |
|---|---|
| `index.html` | The page layout and styles |
| `app.js` | Everything the app does |
| `skins.js` | The themes (Classic, Dark grunge, Basketball, Anime, Black Music, Rock, Artist) |
| `config.js` | **Your** Firebase settings and the two allowed emails |
| `firestore.rules` | Database lock: only you two can read or write |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Make it installable on your phone and able to show notifications |
