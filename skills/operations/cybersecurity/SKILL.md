---
name: cybersecurity
description: SMB cybersecurity basics — protecting small business data, phishing defense, password management, backups, payment security, employee awareness, incident response basics. Use when securing a small business, after a security scare, or building security practices.
---

# SMB Cybersecurity Basics

Small businesses are prime targets — 43% of cyberattacks hit small businesses, and 60% close within 6 months of a major breach. You don't need an enterprise security team; you need the fundamentals done right.

## The Biggest Risks (in order)
1. **Phishing**: fake emails/messages stealing credentials — #1 attack vector
2. **Ransomware**: encrypts your files, demands payment
3. **Weak passwords/credential reuse**: brute force + credential stuffing
4. **Unpatched software**: known vulnerabilities exploited automatically
5. **No backups**: one attack = total loss
6. **Payment fraud**: fake invoices, CEO fraud, UPI scams

## Password & Access Management
- **Password manager**: Bitwarden (free), 1Password, LastPass — unique password per account, generated strong ones.
- **2FA everywhere**: email, banking, payment gateways, admin panels — non-negotiable.
- **Principle of least privilege**: employees get access only to what they need.
- **Offboarding checklist**: remove access same day someone leaves.

## Phishing Defense (human firewall)
- **Verify before clicking**: hover links, check sender domain carefully (amaz0n.com ≠ amazon.com).
- **No urgency obedience**: "Your account will be suspended in 24hrs" = classic phishing.
- **Call to verify**: payment change requests → call known number, never reply to the email.
- **Training**: 15-min quarterly awareness session — phishing simulation if budget allows.
- **Payment verification rule**: ANY change to bank details/payment instructions requires verbal confirmation from a known contact.

## Backups (your real insurance)
- **3-2-1 rule**: 3 copies, 2 different media, 1 offsite/cloud.
- **Automated daily backups**: Google Workspace/OneDrive/Microsoft 365 have built-in — enable them.
- **Test restores quarterly**: backup you can't restore is not a backup.
- **Immutable/offline copy**: ransomware encrypts connected backups — keep one offline or cloud versioned copy.

## Device & Network Security
- **Auto-updates ON**: OS, browsers, antivirus — unpatched = vulnerable.
- **Antivirus**: Windows Defender (built-in, sufficient) + Malwarebytes for scans.
- **Wi-Fi**: WPA2/WPA3, strong password, guest network for visitors.
- **Full disk encryption**: BitLocker (Windows) / FileVault (Mac) — protects stolen laptops.
- **Screen lock**: auto-lock after 5 min idle.

## Payment & Financial Fraud
- **UPI safety**: verify VPA name before paying, never share UPI PIN, beware "refund" scams.
- **Invoice fraud**: verify new vendor bank details by phone before first payment.
- **CEO fraud**: urgent payment requests via email/WhatsApp — always verify via second channel.
- **GST/invoice tampering**: digital invoices with sequential numbering, reconciliation.

## Data Protection Basics
- **Customer data**: collect minimum needed, store securely, don't share casually.
- **India DPDP Act 2023**: consent for data collection, breach notification, data principal rights — compliance basics matter even for small biz.
- **WhatsApp/email hygiene**: don't share customer lists publicly, use BCC for mass emails.
- **Cloud security**: enable 2FA on all SaaS accounts (Google, Meta, banking, accounting).

## Incident Response (if breached)
1. **Disconnect**: isolate affected device/network immediately.
2. **Assess**: what was accessed? customer data? financial? credentials?
3. **Change credentials**: all passwords from a clean device.
4. **Notify**: customers if their data compromised (legally required in many cases).
5. **Report**: cybercrime.gov.in (India), bank/provider if financial fraud.
6. **Document**: timeline, what happened, what you changed — for insurance/legal.

## Quick Wins Checklist
- [ ] Password manager deployed, all accounts migrated
- [ ] 2FA on email, banking, payment gateways, admin accounts
- [ ] Backups enabled + restore tested
- [ ] Auto-updates enabled on all devices
- [ ] Payment verification rule communicated to team
- [ ] Anti-phishing 15-min team session done
- [ ] Guest Wi-Fi separated from business network
- [ ] Written incident contact list (bank, IT support, lawyer)

## What to Skip (for now)
- Enterprise SIEM, SOC teams, penetration tests — overkill for SMB
- On-premise servers — cloud is more secure than most SMB setups
- Perfect compliance certifications — do the basics first, certify when needed
