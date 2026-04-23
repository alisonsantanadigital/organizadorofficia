# Security Specification - Organizador de Tarefas Contábeis

## 1. Data Invariants
- A `Task` must have a valid `client_id` pointing to an existing client.
- `priority` and `status` fields are restricted to specific enums.
- `created_at` and `sent_at` must use server timestamps.
- Only authenticated employees (admins) can modify client and task data.
- Clients can (potentially) view their own tasks but not others (though the primary user is the office employee).

## 2. The Dirty Dozen Payloads
1. **Identity Spoofing**: Attempt to create a client with a fake `ownerId` (if we used ownership, but here we assume employee-based access).
2. **Resource Poisoning**: Task title with 2MB of junk text.
3. **Enum Break**: Task status set to `deleted` (not in enum).
4. **Relational Sync Break**: Create checklist item for a non-existent task.
5. **PII Leak**: Unauthenticated user trying to list all clients.
6. **Immutable Break**: Trying to update `created_at` on a client.
7. **Temporal Fraud**: Setting `due_date` to 100 years in the past.
8. **Shadow Field**: Adding `isAdmin: true` to a client document.
9. **Query Scraping**: Listing tasks without filtering by client (if client-only access was intended).
10. **State Shortcut**: Moving task from `pending` to `archived` bypassing logic.
11. **ID Poisoning**: Document ID with a 1.5KB invalid character string.
12. **Denial of Wallet**: Batch write of 500 tasks for a single client in one request.

## 3. Test Runner (Draft)
A separate `firestore.rules.test.ts` will be implemented to verify these.
