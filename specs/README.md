# RushX specifications

Store each spec in `specs/<spec-name>/`, using a descriptive lowercase name with hyphens, such as `customer-profile`.

Each spec contains:

- `requirements.md`: scope, customer behavior, acceptance criteria and requirement approvals.
- `design.md`: user experience, technical design, decisions and design approvals. If a separate design is unnecessary, record that decision here.
- `tasks.md`: ordered implementation tasks, dependencies, validation checks and progress.

Finalize requirements first, then review the design where needed, then prepare and review implementation tasks before implementing them. Record approval dates and keep task status consistent with actual evidence. Link to these documents from context and PRs rather than keeping duplicate copies in `docs/`.

## Discovery workstreams

- [SEO and digital marketing — discovery](seo-digital-marketing/discovery.md): merged in PR #86. [Revision 2 requirements](seo-digital-marketing/requirements.md) received independent PASS and owner scope approval on 2026-11-28; merged in PR #88. [Strategy/design](seo-digital-marketing/design.md) direction was accepted by the owner for task planning on 2026-11-29. [Task plan](seo-digital-marketing/tasks.md) was accepted for the initial public-only tranche; [baseline and scoped completion evidence](seo-digital-marketing/validation.md) are recorded. Implementation and later scope remain separately gated.

## Specs

| Spec | Requirements | Design | Tasks |
|---|---|---|---|
| Homepage repair preview | [Requirements](homepage-repair-preview/requirements.md) | [Design](homepage-repair-preview/design.md) | [Tasks and evidence](homepage-repair-preview/tasks.md) |
| WhatsApp lifecycle updates (task review) | [Requirements](whatsapp-lifecycle-updates/requirements.md) | [Design proposal](whatsapp-lifecycle-updates/design.md) | [Implementation tasks](whatsapp-lifecycle-updates/tasks.md) |
| Privacy and data deletion (design/task review) | [Requirements](privacy-and-data-deletion/requirements.md) | [Design proposal](privacy-and-data-deletion/design.md) | [Implementation tasks](privacy-and-data-deletion/tasks.md) |
| Customer profile | [Requirements](customer-profile/requirements.md) | [Design](customer-profile/design.md) | [Tasks](customer-profile/tasks.md) |
| Nexon EV charger repair landing | [Requirements](nexon-ev-charger-repair/requirements.md) | [Design](nexon-ev-charger-repair/design.md) | [Tasks and evidence](nexon-ev-charger-repair/tasks.md) |
| EV model charger guides | [Requirements](ev-model-charger-guides/requirements.md) | [Design](ev-model-charger-guides/design.md) | [Tasks](ev-model-charger-guides/tasks.md) |
| Admin repair email | [Requirements](admin-repair-email/requirements.md) | [Design](admin-repair-email/design.md) | [Tasks](admin-repair-email/tasks.md) |
| Guest repair enquiries | [Requirements](guest-repair-enquiries/requirements.md) | [Design](guest-repair-enquiries/design.md) | [Tasks and evidence](guest-repair-enquiries/tasks.md) |

Earlier specifications and operational references in `docs/` retain their existing locations until deliberately reorganized. New specs follow this structure.
