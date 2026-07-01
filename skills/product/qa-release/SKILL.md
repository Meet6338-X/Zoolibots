---
name: qa-release
description: QA and release checklists — test planning, regression testing, release management, deployment checklists, bug triage, quality gates. Use when planning releases, writing test plans, managing deployments, or ensuring quality before launch.
---

# QA & Release Checklists

## Test Planning

### Test types
- **Unit tests**: individual functions/components work correctly
- **Integration tests**: components work together (API + database)
- **E2E tests**: full user flows work (signup → purchase → receipt)
- **Manual testing**: exploratory, edge cases, UX issues automation misses
- **Performance testing**: load, stress, spike testing
- **Security testing**: OWASP top 10, penetration testing
- **Accessibility testing**: WCAG compliance, screen readers, keyboard nav

### Test case structure
- **ID**: unique identifier
- **Title**: what you're testing
- **Preconditions**: setup needed
- **Steps**: numbered actions
- **Expected result**: what should happen
- **Actual result**: what happened (fill during execution)
- **Status**: pass/fail/blocked
- **Severity**: critical/high/medium/low

## Regression Testing
- **Smoke tests**: critical paths work after every deploy (30 min max)
- **Full regression**: comprehensive suite before major releases
- **Risk-based**: prioritize tests for areas most likely to break
- **Automation**: automate repetitive regression tests (Selenium, Cypress, Playwright)

## Bug Triage
- **Severity**: Critical (system down/data loss), High (major feature broken), Medium (workaround exists), Low (cosmetic).
- **Priority**: business impact × urgency. Critical severity ≠ high priority if rare edge case.
- **Reproduction steps**: always required. "It doesn't work" is not a bug report.
- **Environment**: browser, OS, device, user role, data state.
- **Screenshots/video**: visual bugs especially.

## Release Checklist

### Pre-release
- [ ] All critical bugs fixed
- [ ] Regression tests pass
- [ ] Performance benchmarks met
- [ ] Security scan clean (no critical/high vulnerabilities)
- [ ] Documentation updated (user docs, API docs, changelog)
- [ ] Stakeholder sign-off (product, engineering, QA)
- [ ] Rollback plan documented and tested
- [ ] Communication plan ready (customers, support, sales)
- [ ] Monitoring/alerting configured for new features

### Release day
- [ ] Deploy during low-traffic window
- [ ] Deploy to staging first, verify, then production
- [ ] Monitor error rates, performance, user reports
- [ ] Have rollback ready if issues detected
- [ ] Communicate release to team and users

### Post-release
- [ ] Monitor metrics for 24–48 hours
- [ ] Collect user feedback
- [ ] Hotfix critical issues immediately
- [ ] Retrospective: what went well, what to improve

## Deployment Strategies
- **Blue-green**: two environments, switch traffic instantly. Zero downtime, easy rollback.
- **Canary**: release to 5–10% users first, monitor, then expand.
- **Feature flags**: deploy code dark, enable for specific users/percentage.
- **Rolling**: update instances gradually. Simpler but riskier.

## Quality Gates
Define measurable criteria before release:
- Test coverage >80% for critical paths
- Zero critical/high bugs open
- Performance within 10% of baseline
- Security scan: zero critical vulnerabilities
- Accessibility: WCAG 2.1 AA compliance
- Documentation complete

## Tools
- **Test management**: TestRail, Zephyr, Qase, Notion
- **Automation**: Selenium, Cypress, Playwright, Puppeteer
- **Performance**: JMeter, k6, Gatling, Lighthouse
- **Security**: OWASP ZAP, Burp Suite, Snyk, Dependabot
- **Monitoring**: Datadog, New Relic, Sentry, PagerDuty
- **Feature flags**: LaunchDarkly, Split, Unleash

## Common Mistakes
- Testing only happy path (edge cases break production)
- No rollback plan (panic deploys make it worse)
- Skipping regression after bug fixes (fix one, break three)
- Deploying on Friday afternoon (weekend incidents)
- No monitoring after release (don't know if it broke)
- Testing in production with real users (use staging)
