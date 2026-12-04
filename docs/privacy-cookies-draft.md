# Privacy policy — draft cookies/tracking revision (NOT PUBLISHED)

Draft for Chairman review. Nothing here has been applied to the site.

## What this changes

| Current | Proposed |
|---|---|
| "Cookies and Analytics" — one paragraph, no vendors named | "Cookies and Tracking Technologies" — categories, named providers, durations, and choices |
| Chat widget not mentioned anywhere | New "Chat and Messaging" disclosure: messages and contact details go to Zuops |
| "You can control cookies through your browser" | Real choices list: browser controls, GA opt-out, Google Ads, Meta, LinkedIn |
| No statement about advertising cookies | One honest line: we do not sell; some cookies support advertising measurement, which some laws treat as sharing |
| No EEA/UK posture | Consent-denied posture for EEA/UK visitors |

## Replacement section (replaces "Cookies and Analytics")

```tsx
<section>
  <h2 className="mb-3 text-xl font-semibold text-ink">Cookies and Tracking Technologies</h2>
  <p>
    We use cookies and similar technologies for four purposes. We name what we use because a
    general statement would not tell you anything useful.
  </p>

  <div className="mt-4 space-y-4">
    <div>
      <h3 className="font-semibold text-ink">Strictly necessary</h3>
      <p>
        Your theme preference (light or dark) is stored in your browser so the site does not flash the
        wrong colour on each page. Security and load-balancing cookies may also be set by our host.
        These are required for the site to work and are not used to track you.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-ink">Measurement</h3>
      <p>
        Google Analytics 4 sets <code>_ga</code> and <code>_ga_XQ69EH26MW</code>, which last about 400
        days, so we can see which pages are used, where visitors came from, and which campaigns produce
        enquiries. We do not use it to identify you personally.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-ink">Advertising measurement</h3>
      <p>
        Advertising platforms may set cookies through our pages when you visit: Google Ads
        (<code>_gcl_au</code>, about 82 days), Meta (<code>_fbp</code>, about 89 days), and LinkedIn
        (<code>_li_dcdm_c</code>, <code>_li_ss</code>, <code>_lc2_fpi</code>, <code>_lc2_fpi_js</code>,
        session to about a year). Where they are present, they let a platform recognise that a visit led
        to an enquiry, so we can measure advertising and avoid paying for audiences that never convert.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-ink">Our chat widget</h3>
      <p>
        Our website chat is served from <code>app.lillianmgmt.com</code>, a subdomain of this site. It
        stores a theme preference and may set product-analytics and advertising cookies described in this
        section. Because it runs on our own domain rather than a third-party domain, any cookies it sets
        are stored for lillianmgmt.com rather than being isolated to the provider.
      </p>
    </div>
  </div>

  <h3 className="mt-6 mb-2 font-semibold text-ink">Your choices</h3>
  <ul className="list-inside list-disc space-y-1">
    <li>Most browsers let you block or delete cookies; blocking all of them may break parts of the site.</li>
    <li>Google Analytics opt-out browser add-on: <a className="text-accent hover:underline" href="https://tools.google.com/dlpage/gaoptout">tools.google.com/dlpage/gaoptout</a></li>
    <li>Google ad settings: <a className="text-accent hover:underline" href="https://myadcenter.google.com">myadcenter.google.com</a></li>
    <li>Meta ad settings: <a className="text-accent hover:underline" href="https://www.facebook.com/adpreferences">facebook.com/adpreferences</a></li>
    <li>LinkedIn ad settings: <a className="text-accent hover:underline" href="https://www.linkedin.com/psettings/advertising">linkedin.com/psettings/advertising</a></li>
  </ul>

  <p className="mt-4">
    We do not sell personal information. Some of the cookies described above support advertising
    measurement, which some privacy laws treat as “sharing” for cross-context behavioural advertising.
    You can limit that using the settings above or by contacting us.
  </p>

  <p className="mt-3">
    For visitors in the European Economic Area, the United Kingdom and Switzerland, our measurement and
    advertising tags run in a consent-denied mode: they do not store identifiers on your device unless
    you grant consent.
  </p>

  <p className="mt-3">
    Do not submit sensitive financial, health, or other highly sensitive information through the
    assessment or the chat widget.
  </p>
</section>
```

## New section (after "Sharing and Service Providers")

```tsx
<section>
  <h2 className="mb-3 text-xl font-semibold text-ink">Chat and Messaging</h2>
  <p>
    The chat widget on this site is provided by Zuops, which hosts our customer relationship records.
    When you open it, what you type, together with any name, phone number, email address or business
    details you give, is transmitted to Zuops and stored there so we can reply, answer questions, and
    book a review. We use it for those purposes only. Do not send card numbers, passwords, or other
    sensitive information through the chat. You can ask us to delete a conversation by emailing
    support@lillianmgmt.com.
  </p>
</section>
```

## Consent Mode v2 — proposed head snippet (in `index.html`, after the existing gtag stub)

```html
<script>
  // Consent Mode v2: deny storage for EEA/UK/CH by default, allow elsewhere.
  // Set BEFORE the GA4 config call so the first hit is governed by it.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    region: ['GB','CH','AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU',
             'IE','IT','LV','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','IS','LI']
  });
  gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted'
  });
</script>
```

Consequence to accept deliberately: GA4 will show EEA traffic as consent-denied, so those sessions appear
in aggregate without cookies. US traffic is unaffected — full measurement as today.

## Also worth doing at the same time

- Update the effective date to the publication date.
- Add one line to "Information We Collect" covering chat transcripts.
- Ask Zuops whether the widget can be served from a host outside lillianmgmt.com. If yes, the Meta and
  LinkedIn cookies stop being written onto our own domain, and this whole section gets simpler.
- Ask Zuops which scripts and cookies the widget itself loads. **Do not publish the vendor-specific claims
  about the widget until they answer.** See the attribution note below.

## Attribution note — read before publishing

My first reading said the widget brought the Meta and LinkedIn cookies, because the site's own source
contains no pixel code. A controlled retest disproved the method I used: after clearing **all** browser
cookies and reloading, the only cookies set on the first page load were `_ga` and `_ga_XQ69EH26MW`.

So the honest position today is:

- verified: Google Analytics 4 sets `_ga` on load, from our own tag
- verified: the widget injects an iframe from app.lillianmgmt.com on our own domain
- **unverified**: which code sets `_fbp`, `_li_*`, `_lc2_fpi`, `__eventn_*`, `_gcl_au`

The draft above is therefore written in "may set" language for those, which is both accurate and standard.
Tighten it only when Zuops confirms.

## Not proposed

A cookie consent banner. No Illinois or federal rule requires one at this traffic level, and a banner would
cost enquiries to solve a problem limited to European visitors, which Consent Mode already addresses.
