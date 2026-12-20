# Analytics event plan

No analytics are installed on this site today, and none are proposed for
installation without the owner's decision: the audience is enterprise buyers and
individuals planning a home, and the site currently sends nothing to any third
party. This is the plan to switch on when he decides to, so the decision is about
consent and a provider, not about what to measure.

## Events

| Event | Fires when | Why it is worth counting |
| --- | --- | --- |
| `demo_open` | The PVM demo link is followed | Separates "read about PVM" from "tried PVM" |
| `lina_start` | The Lina app link is followed | The individual side's only conversion signal |
| `contact_submit` | The contact form is accepted | The enterprise funnel's endpoint |
| `demo_request_submit` | The request-a-demo form is accepted | The higher-intent endpoint, counted apart from contact |
| `lang_switch` | The language switcher is used | Says whether the English site is doing any work |
| `product_page_view` | A PVM or Lina page is read | Which product carries the interest |

## Rules

- No personal data in any event: no name, email, phone or message body, and no
  form field values. Only the event name, the page, the language and the
  timestamp.
- No cross-site identifiers, no advertising pixels, no session recording.
- The privacy page must name the provider and the retention period before the
  first event is sent.
- Forms must keep working with analytics blocked; nothing may depend on it.

## What is already measurable without analytics

The form endpoint's own delivery record (the mailbox the enquiry lands in) gives
the count of contacts and demo requests, and the demo's own sign-in records give
the count of demo opens that went further than the login screen. Those are enough
to answer "is the site producing enquiries" without adding a tracker.
