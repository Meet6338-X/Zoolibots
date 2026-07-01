---
name: invoicing
description: Invoicing and payments — invoice creation, payment terms, collections, late payment handling, payment methods, recurring billing. Use when creating invoices, chasing payments, or setting up billing processes.
---

# Invoicing & Payments

## Invoice Essentials
Every invoice must include:
- Your business name, address, contact, tax ID/GST number
- Client name, address, contact
- Invoice number (sequential, never reuse)
- Date issued + due date
- Itemized line items: description, quantity, rate, amount
- Subtotal, tax (GST/VAT/sales tax), total
- Payment terms and methods
- Late payment penalty clause (optional but recommended)

## Payment Terms
- **Net 15/30/60**: payment due X days after invoice date. Net 30 is standard for B2B.
- **Due on receipt**: for new clients, small amounts, or risky customers.
- **50/50 split**: half upfront, half on delivery (projects/services).
- **Milestone payments**: tied to deliverables for large projects.
- **Late fee**: 1.5% monthly (18% APR) is standard; state it on invoice.

## Payment Methods
- **Bank transfer/NEFT/RTGS/IMPS** (India): fastest, lowest fees, traceable.
- **UPI** (India): instant, zero MDR for most transactions.
- **Stripe/PayPal/Razorpay**: card payments, international, recurring billing.
- **Cheque**: declining, but still used in some B2B contexts.
- **Cash**: for small local transactions — always get receipt.

## Collections Process

### Before due date
- Day -3: friendly reminder "invoice #123 due in 3 days"
- Day 0: invoice sent, polite "please find attached"

### After due date
- **Day +1**: polite reminder, assume oversight ("just checking if this was received")
- **Day +7**: firm reminder with late fee notice ("invoice is now X days overdue, late fee applies")
- **Day +14**: phone call + email, request payment date commitment
- **Day +30**: final notice, pause work/services if applicable
- **Day +45**: collections agency or legal action (last resort)

### Red flags (chase early)
- New client with no payment history → require upfront deposit
- Client who disputes invoice → resolve quickly, document agreement
- Client who goes quiet → escalate faster
- Client who pays late consistently → require prepayment going forward

## Recurring Billing
- Automate subscriptions/retainers via Stripe, Razorpay Subscriptions, Chargebee.
- Failed payment recovery: retry 3–4 times over 7 days, email customer each time.
- Annual prepay discount: incentivize upfront cash.
- Dunning management: who handles failed payments, escalation path.

## Tools
- **Free**: Wave, Google Sheets + manual, PayPal invoice
- **Cheap**: Zoho Invoice, FreshBooks, Vyapar (India), Razorpay Invoices
- **Growing**: QuickBooks, Xero, Stripe Invoicing, Chargebee

## Metrics
- Days Sales Outstanding (DSO): average days to get paid. Target <30.
- Invoice-to-cash cycle: invoice sent → payment received.
- % invoices paid on time, late, never.
- Bad debt ratio: uncollectible / total invoiced. Keep <2%.
