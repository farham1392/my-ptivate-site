# Zarrin — Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Every unmatched path returns `PERMISSION_DENIED`.
2. **Admin Authorization**: Only verified Google sign-in matching `fatemehzamani5697@gmail.com` (`email_verified == true`) or a UID present in `/admins/{uid}` is granted admin permissions.
3. **PII Isolation**: `/messages/{messageId}` contains visitor names and email addresses; `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
4. **Public Contact Submission Integrity**: Unauthenticated visitors may `create` a message in `/messages/{messageId}` ONLY when `status == 'unread'`, required keys match exactly (no shadow fields), email matches regex, strings obey length bounds, and timestamps equal `request.time`.
5. **Atomic Reply Synchronization**: Creating `/messages/{messageId}/replies/{replyId}` requires the parent `/messages/{messageId}` document to exist and to transition atomically to `status == 'replied'` (`getAfter(...)`).
6. **Immutable Fields**: `createdAt` on `/projects` and `/messages`, and `authorUid` on `/messages/{messageId}/replies`, cannot be altered after creation.
7. **ID Poisoning Guard**: Single-document operations validate document IDs against `^[a-zA-Z0-9_\-]+$` and max length 128 chars.
8. **Zero Shadow Fields**: Every `create` validates exact `hasAll` + `hasOnly` keys; every `update` validates `affectedKeys().hasOnly(...)` paired with the full entity validation helper.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated read of messages**: `GET /messages/msg_1` with `auth = null` → `PERMISSION_DENIED`.
2. **Non-admin authenticated read of messages**: `GET /messages/msg_1` with `email = stranger@example.com` → `PERMISSION_DENIED`.
3. **Email spoofing attack**: `GET /messages/msg_1` with `email = fatemehzamani5697@gmail.com`, `email_verified = false` → `PERMISSION_DENIED`.
4. **Shadow field on message create**: `{ senderName, senderEmail, language: "en", body, status: "unread", createdAt: serverTimestamp, updatedAt: serverTimestamp, isAdmin: true }` → `PERMISSION_DENIED`.
5. **Status shortcutting on message create**: `{ ..., status: "replied" }` → `PERMISSION_DENIED`.
6. **Client timestamp forgery on message create**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` → `PERMISSION_DENIED`.
7. **Invalid email format on message create**: `{ ..., senderEmail: "not-an-email" }` → `PERMISSION_DENIED`.
8. **Oversized body DoS on message create**: `{ ..., body: "a".repeat(5000) }` → `PERMISSION_DENIED`.
9. **ID poisoning on message create**: `SET /messages/bad..id$with!junk` → `PERMISSION_DENIED`.
10. **Self-assigned admin escalation**: `SET /admins/attacker_uid { email: "attacker@example.com" }` → `PERMISSION_DENIED`.
11. **Non-admin project overwrite**: `UPDATE /projects/proj_1 { titleEn: "Hacked" }` with `email = stranger@example.com` → `PERMISSION_DENIED`.
12. **Orphaned / non-atomic reply**: `CREATE /messages/msg_1/replies/rep_1` without updating parent `status` to `'replied'` → `PERMISSION_DENIED`.
