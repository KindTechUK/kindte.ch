# Contact — draft words

Status: first draft by Claude, 8 December 2026. Not yet edited by the owner. The owner answered the four points below on 8 and 9 December, asked one at a time, and approved the design on 11 December ("looks good"). Built that day as `src/pages/contact/index.astro`, which holds the words from now on, with `src/pages/contact/sent.astro` for "Message sent". This file is the record of the draft.

Design: Contact (`.stitch/designs/contact-desktop.png`, approved 11 December). It shows the form page only, so the plain text style for the privacy notice is still to be worked out when that page is built.
Sources: the Home page words, the organisation profile as published on 8 December 2026, and `.stitch/SITE.md` ("A form. People who want to contribute to the open tools are sent to GitHub.").

The four points put to the owner, with the answers:
- **The form service.** GitHub Pages cannot receive a form, so a service must take the message and pass it on by email. See "Form services" at the foot of this file. Claude suggested Forminit's free plan. **Settled on 8 December 2026: the owner chose Forminit's free plan.** The owner signs up; Claude does not create the account.
- **The address that receives the messages.** Today's site shows no email address, and the mailboxes were still to be chosen. **Settled on 9 December 2026: a new address at kindte.ch, `hello@kindte.ch`.** It needs a mail service for the domain first. Until the mailbox works, the page shows no address (rule 3 in `AGENTS.md`: a link goes only to something a visitor can open today).
- **Who is responsible for the data.** The privacy notice must name a person or an organisation, with a way to reach them. UK data protection law asks for it. Claude cannot write the notice until you say who that is. **Answered on 9 December 2026: Kindtech, as a registered organisation, but the registration is not finished.** The privacy notice is held back until the owner gives the registered name and number. The form stays off the live site until the notice is published.
- **A promise on replies.** The draft makes none. Say if you want a line such as how soon someone replies. **Settled on 9 December 2026: no promise.**

## Menu

Kindtech (wordmark) · About · Open tools · Product · Research · Contact (current page, shown as the button)

## 1. Opening

**Heading:** Get in touch

**Lead:** Tell us the question you cannot answer today, or the task that takes too long.

## 2. The form

Every box has a label above it. Boxes that must be filled in say so in words.

- **Your name** (needed)
- **Your email address** (needed). Under it: "We use it only to reply to you."
- **Your organisation** (if you have one)
- **Your message** (needed)

Under the boxes: "What you send goes to Kindtech by email and is used only to reply to you. Read the privacy notice."

**Button:** Send message

**After sending:** "Thank you. Your message is on its way."

**If it cannot be sent:** "Your message was not sent. Please try again, or write to us at hello@kindte.ch." Until the mailbox works, the message ends at "Please try again."

## 3. Other ways in

Two small panels beside or under the form.

### Want to help build the tools?
Everything is open on GitHub. The contributing guide says where to start.
Link: Read the contributing guide (https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md)

### Found a security or privacy problem?
Please report it privately.
Link: How to report it (https://github.com/KindTechUK/.github/blob/main/SECURITY.md)

## 4. Footer

Same as Home.

## How the form works

Read from Forminit's docs on 10 and 11 December 2026 (`forminit.com/docs/form-blocks/`, `/docs/honeypot/`, `/docs/redirections/`, `/docs/email-notifications/`, `/docs/authorized-domains/`, `/docs/submit-form-api/`, and the pricing page). Built on 11 December as below.

- **A plain form, with no script from Forminit.** The form posts straight to `https://forminit.com/f/<form id>`. The docs show this with no script, so the page loads nothing from Forminit and sets no cookie (rule 6 in `AGENTS.md`), and it works with scripts off. Forminit's own HTML guide shows only its script; the plain form is on its "form blocks" page.
- **The names Forminit expects for the boxes:** `fi-sender-fullName`, `fi-sender-email`, `fi-sender-company`, `fi-text-message`. A name it does not know makes it turn the whole message away.
- **The spam trap** is a hidden box named `_gotcha`. A person never sees it; a message that fills it in is dropped.
- **After sending**, Forminit sends the visitor on to a page. By default that is Forminit's own thank-you page. A page of ours can be set in Forminit (Form Settings, Redirections), and the pricing page lists that on the free plan. So the site has one more small page, "Message sent" (`/contact/sent/`), holding the "Thank you" line above. **At launch the owner sets the redirection to `https://kindte.ch/contact/sent/`.** Before launch that address does not exist, so the setting is left alone.
- **If it cannot be sent**, a plain form leaves the visitor on Forminit's error page, so the words above can only be shown by a small script of our own that sends the form in the background. **Built plain only (11 December).** Such a script cannot be tried until the form has its id, and Forminit's docs do not say whether it lets a page on another site send that way. Until one is added, the "If it cannot be sent" words are shown nowhere.
- **The form id** comes from the owner's Forminit account. The owner gave it on 11 December and it is in `contactForm.id` in `src/data/site.ts`. If it is ever taken out, the form cannot send and the page says so: "This form is not connected yet, so it cannot send a message." **Proven on 11 December:** Claude sent one test message from the local page, as the owner asked. Forminit answered "The form was submitted successfully", the message was in the form's inbox (not Spam) with the four boxes under the right names, and the notification email reached the address of the owner's account.
- **Where the messages go.** On the free plan the notification goes only to the address of the Forminit account, and the form cannot send it anywhere else. So the account's own address is the inbox. For messages to reach `hello@kindte.ch`, the account must be under that address, or on a paid plan.
- **Replies.** The notification has a Reply-to box. Set to `{{sender.email}}`, a reply goes to the person who wrote. The docs do not say whether the free plan lets it be changed. On 11 December the box was empty. The free plan does let it be changed: the owner chose "Set both" that day and Claude set it to the sender's address and published the workflow. No notification carrying it has been seen yet.
- **Which sites may send.** Under Authorized Domains: `kindte.ch`, and `localhost` while testing. A message from any other site goes to the Spam folder. On 11 December no site was listed, so a message from any site was accepted. The owner chose "Set both" that day and Claude listed `kindte.ch`. Forminit would not take `localhost`: its box asks for a domain such as example.com. A second test message from the local page then went to the Spam folder and sent no notification. **So a message sent from the local preview now lands in Spam**, which Forminit empties after 30 days, and the first message from the live page is the one to check at launch.
- **How long messages are kept.** The free plan has no setting for it: a message stays in Forminit, in Ireland, until someone deletes it. The privacy notice must say so, and someone must do the deleting.
- **What Forminit records with each message, beyond the four boxes** (seen on the test message, 11 December): the country and town it worked out for the sender, the page the form was on, and the sender's browser and kind of device. The privacy notice must say so.
- **One message every five seconds** from one computer is the most Forminit takes in this mode.

## Form services

Read from each service's own pages on 8 December 2026. Check again when signing up.

| Service | Where messages are stored | Free plan | Notes |
| --- | --- | --- | --- |
| Forminit (was Getform) | Ireland | 250 messages a month | A data processing agreement on every plan. A hidden trap field against spam, with no CAPTCHA. On the free plan messages stay until you delete them. |
| Formward | Sweden | 50 messages a month | A data processing agreement on every plan. The free plan deletes messages after 30 days. Founded in 2025, so it has a short record. |
| FormHaven | Germany | None: from 5 euros a month | Messages can be passed on and not kept at all. Run from the Netherlands. A short record. |
| Formspree | United States | 50 messages a month | The best known. The hidden trap field is not on the free plan. |

What the site needs from any of them: a plain form that works with scripts off, no cookies and no script from the service on our page (rule 6 in `AGENTS.md`), and spam kept down without a CAPTCHA that tracks people.

## Words added in the build

The design shows the form before anyone has used it, so these had no draft. Claude wrote them on 11 December; the owner has not yet read them.

- Under a needed box left empty or wrong, with a warning sign: "Enter your name." · "Enter an email address, such as name@example.org." · "Enter your message."
- The "Message sent" page: the heading "Message sent", the line "Thank you. Your message is on its way." (from the draft above), and a button, "Go to the home page".
- Shown only while the form has no id (it has one since 11 December, so this does not show): "This form is not connected yet, so it cannot send a message."
- The label of the spam trap, which no person sees or hears: "Leave this box empty".

## Where the built page differs from the design

- The edge of each box is darker (`#8b7662`, 4.3 to 1 on white). The design's is about 2.3 to 1, and the edge of a box must stand at least 3 to 1.
- Text typed into a box is 16px, not 15px, so a phone does not zoom in on it.
- "We use it only to reply to you." sits above its box, not under it. The forms guide in Modern Web Guidance puts a hint there so the browser's list of saved addresses cannot cover it.
- The current page is not marked in the footer, as on every other page of the site.
