# Public GST registration flow accessibility audit

Status: planning and implementation audit. The official public flow can change, so each item marked "to verify" should be checked against the latest official manual or a manual observation session without submitting personal data.

| Area | Potential issue | Severity | Planned or implemented helper treatment |
|---|---|---:|---|
| Form structure | Long technical screens can be difficult to navigate | High | Six short plain-language sections plus review |
| Field labels | Codes and legal terminology may be unclear | High | Plain-language labels and format help |
| Validation | Errors may not be associated with fields | High | Inline text, `aria-describedby` and `aria-invalid` |
| Keyboard use | Custom controls may trap or lose focus | High | Native inputs, buttons and fieldsets; skip link |
| Screen readers | Status changes may not be announced | Medium | Live saved and toast status regions |
| Mobile use | Wide tables and dense forms are hard to use | High | Responsive single-column layout |
| Privacy | Sensitive data may be mistaken for a submitted application | High | Local-only notice and clear-data control |
| Language | Technical terms may exclude Hindi readers | Medium | Hindi control text and bilingual labels where practical |
| HSN/SAC | Search results may be mistaken for official classification advice | High | Explicit preparation-only notice |

## Manual test plan

- Complete every step using the keyboard only.
- Test forward and backward focus movement.
- Test with NVDA or VoiceOver.
- Validate PAN, PIN, IFSC, email and mobile rejection messages.
- Confirm that changing business type changes the checklist.
- Zoom to 200% and test on a 320px-wide viewport.
- Test local save, restoration, clear data and print/PDF summary.
