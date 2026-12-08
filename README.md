# Skintel

**AI teledermatology and cosmetic skincare recommendations.**

Skintel is a web app that helps you figure out what's going on with your skin using your camera and a short questionnaire. It's inspired by foundation-matching tools (like Maybelline's shade finder), but instead of matching a shade, Skintel is built to identify skin concerns such as acne and blackheads.

> **Note:** Skintel is a student project and is not a medical tool. Its results are not a medical diagnosis.

## Features

- **Camera-based face scan:** uses your device camera to capture your face.
- **Face position verification:** guides the user to position their face correctly before scanning.
- **Obstruction verification:** checks that the face is clearly visible before the scan continues.
- **Demographic questionnaire:** asks about the user's background first, so results can be more relevant to their skin.
- **Authentication page:** sign-in / sign-up screen.
- **Landing page:** hero video and skincare-themed design.

## Project status

This is a **front-end prototype**. The UI, camera flow, and face verification are in place. The AI skin analysis has **not been integrated yet**.

**Roadmap**
- [ ] Integrate an AI model to detect skin concerns (acne, blackheads, etc.)
- [ ] Personalized skincare product recommendations based on results and questionnaire answers
- [ ] Backend for accounts and saved results

## Tech stack

- HTML
- CSS
- JavaScript

## Running locally

1. Clone the repository:
   ```bash
   git clone https://github.com/vallisien/Skintel.git
   ```
2. Open the folder and serve `index.html` with a local server (for example, the **Live Server** extension in VS Code, or `npx serve`).
3. Allow camera access when your browser asks.

> Browsers only allow camera access on `localhost` or HTTPS, so opening the file directly may not work.

## Author

Built by Sandy Rosete, BS Information Technology, Technological University of the Philippines – Manila.
