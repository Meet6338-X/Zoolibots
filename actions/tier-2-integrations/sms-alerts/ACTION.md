---
name: sms-alerts
tier: 2
credits: 4
requires: [llm, sms-provider]
status: spec
---

# Action: SMS Alerts & Notifications

**Tier**: 2 — LLM + SMS API | **Credits**: 4 per 100 SMS

## Purpose
Transactional SMS: appointment reminders, order updates, payment reminders, OTP-adjacent alerts.

## Pipeline
1. **Trigger**: event from system (appointment tomorrow, invoice due, order shipped)
2. **Generate**: LLM writes concise SMS (<160 chars for single segment, GSM-7 encoding)
3. **Send**: via SMS provider API/DLT-compliant route (India mandatory)
4. **Track**: delivery reports via webhook
5. **Cost control**: transactional only — never promotional (TRAI regulations)

## Free APIs / self-hosted (pick one)
- **MSG91**: cheapest India SMS (~₹0.11–0.15/SMS), free trial credits, DLT-integrated
- **Twilio**: $15 free trial credit, then ~$0.0079/SMS US / India via partners
- **Textlocal**: free trial, India-focused
- **Jasmin SMS Gateway** (self-hosted): open-source SMS gateway — needs GSM modem/hardware or SMPP connection
- **PlaySMS** (self-hosted): open-source SMS gateway with HTTP API — same hardware requirement
- **ntfy** (self-hosted): free push notifications — for internal team alerts, not customer SMS
- **WhatsApp API** (from `whatsapp-broadcast`): often better/cheaper than SMS in India — prefer WA where possible

## India compliance (DLT — mandatory)
- SMS headers (Sender ID) + templates must be registered on DLT portals (Jio/Airtel/VIL)
- Promotional SMS needs explicit consent; transactional doesn't
- Non-DLT SMS = blocked delivery

## Postgres tables
`sms_templates` (DLT template ID, content), `sms_logs` (to, content, status, cost)
