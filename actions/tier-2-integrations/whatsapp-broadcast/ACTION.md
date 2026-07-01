---
name: whatsapp-broadcast
tier: 2
credits: 10
requires: [llm, whatsapp-api, contact-list]
status: spec
---

# Action: WhatsApp Broadcast Campaign

**Tier**: 2 — LLM + WhatsApp API | **Credits**: 10 per broadcast (template + audience)

## Purpose
Send template broadcasts to opted-in WhatsApp contacts, track delivery/read/reply, handle responses.

## Pipeline
1. **Audience**: Postgres `whatsapp_contacts` (phone, name, opt-in status, tags)
2. **Template**: LLM generates copy within Meta template rules (no URLs in first msg for new convos, clear CTA)
3. **Submit template**: Meta approval (can take minutes–48hrs) via BSP
4. **Send**: broadcast to segment (all / tagged / custom list)
5. **Track**: sent → delivered → read → replied via webhooks
6. **Reply flow**: auto-reply ack → human notified → optional chatbot qualification
7. **Report**: stats per broadcast

## Free APIs / self-hosted (pick one)
- **Meta WhatsApp Cloud API**: direct, free tier — service conversations free, template msgs ~₹0.115–0.35 each; needs Meta Business verification
- **AiSensy** (India): free tier ~1k msgs/mo, easiest onboarding, no tech needed
- **Interakt**: free trial, good for SMB
- **WAHA / Evolution API** (self-hosted): unofficial gateways — free but ban risk; use only for non-critical or with aged numbers
- **Telegram Bot API**: completely free — use as companion channel for opted-in users

## Compliance
- Opt-in mandatory (user must message you first or explicitly opt in)
- STOP keyword handling → instant opt-out + suppress
- No 9pm–9am sends; quality rating drops if block rate >5%

## Postgres tables
`whatsapp_contacts`, `whatsapp_templates`, `broadcasts`, `broadcast_recipients`, `whatsapp_events`
