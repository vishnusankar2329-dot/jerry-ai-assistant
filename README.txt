JERRY AI — Android-friendly starter app
=======================================

WHAT THIS PACKAGE IS
- An installable web app (PWA) with the selected dark/cyan JARVIS-inspired interface.
- Voice input uses browser SpeechRecognition when supported.
- Spoken replies use the voices available on the Android device.
- Includes basic local commands: time, date, web search, and shortcuts to YouTube/Google/WhatsApp.
- Includes a simple reminder timer while the app remains open.
- Optional secure AI backend example is in /backend.

IMPORTANT LIMITATIONS
- This package is not a compiled APK and cannot silently take control of Android.
- Install as a home-screen web app by hosting it over HTTPS and opening it in Chrome.
- Android/browser support for speech recognition and speech voices varies by device.
- App launching, background listening, notifications, calls, SMS, settings changes, and other privileged phone actions require native Android permissions and/or a dedicated Android app. This PWA cannot perform all of those actions.
- General AI chat requires deploying the backend and supplying your own API key as a server environment variable. Never put an API key in index.html or app.js.

HOST THE WEB APP
1. Upload the contents of this folder (index.html, style.css, app.js, manifest.json, sw.js) to an HTTPS static host.
2. Open the hosted URL in Chrome on Android.
3. Chrome menu > Install app or Add to Home screen.
4. Allow microphone access when prompted.
5. In JERRY Settings, enter your deployed backend URL ending in /chat.

DEPLOY THE AI BACKEND
1. Deploy the /backend folder to a Node.js hosting service.
2. Set environment variable OPENAI_API_KEY to your own API key in the hosting dashboard.
3. Optionally set OPENAI_MODEL to a model available to your API account.
4. Start command: npm start
5. Copy the public backend URL and add /chat in JERRY Settings.
6. Configure CORS to restrict origins to your hosted JERRY app before production use.

TEST COMMANDS
- "What time is it?"
- "What's today's date?"
- "Open YouTube"
- "Search cats"
- "What can you do?"

This is a starter build, not a finished native personal-assistant replacement.
