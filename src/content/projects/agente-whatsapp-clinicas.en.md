---
title: AI WhatsApp agent for clinics
summary: A virtual assistant that handles a clinic's WhatsApp 24/7, answers questions, books, reschedules and cancels appointments, and hands the conversation to a person when needed.
lang: en
stack: [Python, FastAPI, PostgreSQL, AI (LLM), React, TypeScript, Docker]
cover: ./img/agente-whatsapp-clinicas/portada.png
order: 1
gallery:
  - src: ./img/agente-whatsapp-clinicas/demo.png
    alt: WhatsApp simulator with a patient booking an appointment, next to the tools the agent runs.
  - src: ./img/agente-whatsapp-clinicas/agenda.png
    alt: Staff panel with the upcoming schedule; the icon tells apart bookings made by the bot and by the front desk.
  - src: ./img/agente-whatsapp-clinicas/derivado.png
    alt: A patient with an urgent issue, handed over to the front desk so a person can reply.
---

## The challenge

Clinics spend a big part of the day answering WhatsApp: prices, opening hours, appointments to move or cancel. After hours, messages pile up and patients go to whoever replies first.

## The solution

An AI agent connected to the clinic's WhatsApp that talks naturally and works on the **real schedule**:

- Answers FAQs, prices and opening hours using **only** the clinic's own information.
- Checks real availability and **books, reschedules and cancels** appointments, with multiple practitioners, per-service durations and holidays.
- Sends **automatic reminders** before each appointment.
- Detects emergencies, clinical topics or requests to talk to someone and **hands over to a person**: the bot pauses and the team replies from the panel.
- Transcribes **voice notes** (optional, runs locally).

The team works in a **web panel** with the schedule, each patient's full history, an inbox of conversations waiting for a person and role-based user management.

## Technical decisions

- **The AI proposes, the code decides.** The language model never books on its own: it calls tools (`ver_disponibilidad`, `proponer_cita`, `confirmar_cita`…) and the code validates every booking. No made-up appointments.
- **Swappable AI provider** (Gemini, Groq or a fully local model with Ollama) by changing configuration only.
- **Each clinic is configured without touching code**: name, hours, practitioners, services, prices and FAQs in a single file.
- Works with the WhatsApp Cloud API directly or through **Chatwoot** as a shared inbox for the front desk.
- FastAPI backend with PostgreSQL and migrations, React + TypeScript panel, all packaged with Docker and covered by **65 automated tests**.
