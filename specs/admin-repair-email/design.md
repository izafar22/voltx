# Design

Use the existing MongoDB embedded outbox pattern with a private admin_email field in each new repair. No second intake database or dependency on customer WhatsApp consent. Keep queue state out of API responses. A separate production worker with a worker-only Gmail secret claims due entries atomically. Read guest contact from the enquiry, otherwise fetch only the account name and phone. Never accept recipients, links or subject content from request fields. Send plain text and escaped HTML over authenticated TLS. Treat an ambiguous SMTP handoff as uncertain for human reconciliation, not an automatic retry. A stable Message-ID aids reconciliation but cannot ensure exactly-once delivery.

## Activation after separate approval

Keep disabled outside production. Use a supervised worker running the same backend release and virtual environment, working directory backend, command `python -m services.admin_email`. Supply MONGO_URL and DB_NAME for the same database as the API and permit index creation. Allow outbound TLS to smtp.gmail.com on port 465. Set APP_ENV=production and ADMIN_REPAIR_EMAIL_ENABLED=true on the worker. Supply RUSHX_GMAIL_APP_PASSWORD through a protected worker-only secret using a dedicated Gmail app password with two-step verification. Keep credentials out of logs, Git, chat and the API. Restrict inbox access and check forwarding rules because notifications contain customer data.

Start the worker first, then enable the same flag on the production API and restart it. Verify one approved synthetic enquiry arrives in the admin inbox. No historical backfill. Monitor worker health and counts by admin_email.state, including oldest pending time. Idle polling interval is 15 seconds. Gmail acceptance does not prove inbox delivery.

## Recovery

Transient failures retry after 1, 5 and 30 minutes. Inspect failed entries after correcting configuration. An interrupted send or a claim older than five minutes becomes uncertain. Check Gmail Sent and Inbox by request reference or Message-ID before considering a manual retry. Only after confirming non-delivery and obtaining approval, reset that single entry to pending with attempts zero and due set to current Unix seconds. Never bulk replay. To roll back, disable the API flag, restart the API, stop the worker and revoke the dedicated app password. Existing pending entries remain for reconciliation before restart.
