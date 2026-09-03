# Sprint 3 — Inquiries

- [ ] `POST /api/inquiries` with valid body returns 201 and status `new`
- [ ] Missing name/email/phone returns 400
- [ ] Honeypot filled does not create a row
- [ ] Intent must be staycation, dining, event, or team-building
- [ ] `/book` submit sends POST `/api/inquiries`
- [ ] Success copy: “We’ll confirm within 1–2 business days”
- [ ] Admin inquiry list requires a session (401 without)
- [ ] Status can move new → contacted → confirmed / declined
- [ ] Dashboard counts new inquiries
