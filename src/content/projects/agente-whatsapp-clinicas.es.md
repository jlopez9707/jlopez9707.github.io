---
title: Agente de WhatsApp con IA para clínicas
summary: Asistente virtual que atiende el WhatsApp de una clínica las 24 horas, responde dudas, agenda, reagenda y cancela citas, y pasa la conversación a una persona cuando hace falta.
lang: es
stack: [Python, FastAPI, PostgreSQL, IA (LLM), React, TypeScript, Docker]
cover: ./img/agente-whatsapp-clinicas/portada.png
order: 1
gallery:
  - src: ./img/agente-whatsapp-clinicas/demo.png
    alt: Simulador de WhatsApp con un paciente reservando una cita, junto a las herramientas que ejecuta el agente.
  - src: ./img/agente-whatsapp-clinicas/agenda.png
    alt: Panel del equipo con la agenda de los próximos días; el icono distingue las citas reservadas por el bot y por recepción.
  - src: ./img/agente-whatsapp-clinicas/derivado.png
    alt: Conversación de un paciente con una urgencia, derivada a recepción para que responda una persona.
---

## El reto

En una clínica o consultorio, buena parte del día se va en responder WhatsApp: precios, horarios, citas que hay que mover o cancelar. Fuera del horario de atención los mensajes se acumulan y los pacientes se van con quien conteste antes.

## La solución

Un agente con IA conectado al WhatsApp de la clínica que conversa con naturalidad y trabaja sobre la **agenda real**:

- Responde preguntas frecuentes, precios y horarios usando **solo** la información de la clínica.
- Consulta la disponibilidad real y **agenda, reagenda y cancela** citas, con varios profesionales, duración por servicio y feriados.
- Envía **recordatorios automáticos** antes de cada cita.
- Detecta urgencias, temas clínicos o pedidos de hablar con alguien y **deriva a una persona**: el bot se pausa y el equipo responde desde el panel.
- Transcribe **notas de voz** (opcional, en local).

El equipo trabaja en un **panel web** con la agenda, el historial completo de cada paciente, la bandeja de conversaciones que esperan a una persona y la gestión de usuarios con roles.

## Decisiones técnicas

- **La IA propone y el código decide.** El modelo de lenguaje nunca reserva por su cuenta: llama a herramientas (`ver_disponibilidad`, `proponer_cita`, `confirmar_cita`…) y el código valida cada reserva. No hay citas inventadas.
- **Proveedor de IA intercambiable** (Gemini, Groq o un modelo 100 % local con Ollama) cambiando solo la configuración.
- **Cada clínica se configura sin tocar código**: nombre, horarios, profesionales, servicios, precios y preguntas frecuentes en un único archivo.
- Funciona con WhatsApp Cloud API directo o a través de **Chatwoot** como bandeja compartida para recepción.
- Backend en FastAPI con PostgreSQL y migraciones, panel en React + TypeScript, todo empaquetado con Docker y cubierto por **65 pruebas automáticas**.
