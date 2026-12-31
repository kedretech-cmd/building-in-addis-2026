# 2026: Building in Addis

An interactive archive of Kedre Seman's 2026 building year in Addis Ababa, Ethiopia — founder of KEDRE TECH. Built for the DEV New Year Challenge (Build Your 2026 Archive + Google AI category).

## What's inside
- Timeline of real, live 2026 products: kedre.pro.et (96 Amharic blogs), Applywork (46-template CV builder), aitopia.cv (7 Amharic AI tools), CodeMen (code marketplace), alichocommunication.gov.et (government news site), AMJ Trading, kedre.tech, and a daily content machine.
- **Ask my 2026** — a question box powered by Google Gemini (`api/ask.js`, Vercel serverless) that answers only from the archive facts. If no API key is configured, the page gracefully answers from its on-page archive data instead.

## Run / deploy
Static site + one serverless function. Deploy on Vercel free tier:
- Set env `GEMINI_API_KEY` (Google AI Studio free tier) to enable Gemini answers. Optional `GEMINI_MODEL`.
- No build step, no dependencies, no paid services.

## Links
- https://kedre.tech · https://kedre.pro.et · Telegram @kedretech
