# Everyday Guide Desk call landing pages

Buildless consumer pages published from `public/`. Run `node build.mjs` after changing the generated page content. Edit `public/assets/site.css` and `public/assets/site.js` directly.

Phone: +15755776846, provided by the user. Hours: 11 AM–8 PM EST, as provided. Operating days were not supplied, so no daily or weekday claim is displayed. EST is displayed literally; no automated daylight-saving assumption or live-open status is implemented.

Routes: `/`, `/name-change/`, `/wedding-officiants/`, `/privacy/`, `/service-information/`.

All call buttons use `tel:+15755776846`. A visitor initiates dialing with a click. There is no automatic redirect, lead form, fake account lookup, availability claim, booking promise, or government/provider affiliation.

The pages offer general information and explain service limitations. Optional life insurance introductions are disclosed separately, with permission required before a transfer. Existing insurance does not exclude an interested caller.

Google Tag Manager container `GTM-M5L45LNT` loads on all five pages using the owner-supplied current Google tag snippet. The privacy page describes this installation. Published container tags determine additional measurement behavior. Telephone clicks emit both the existing `egd:call-click` DOM event and a `help_desk_call_click` data-layer event with topic, placement and action only. A tap is not a connected call or an insurance transfer. No Google Ads conversion ID, label, forwarding-number replacement, or transfer outcome tag was supplied or configured in this website change. Configure, publish and verify those separately in Google Tag Manager/Google Ads.

Before campaign launch: supply/verify the actual legal operator and contact disclosures, confirm operating days and whether EST means fixed UTC-5 or U.S. Eastern time with daylight saving, confirm the desk can deliver the advertised information, review any help-service fees and referral compensation disclosures, and assess Google Ads government-document rules for the name-change campaign. The website does not claim ad approval.

Render: create a Static Site, deploy the dedicated source branch, use `node everyday-guide-desk-render/check.mjs` as the build command and `everyday-guide-desk-render/public` as the publish directory. Static hosting has no instance fee; workspace bandwidth/build allowances still apply.


Privacy policy: `privacy-content.html` is the source for `/privacy/`. Updated November 27, 2026 for advertising lead forms, requested callbacks, separate permission for life insurance follow-up, and authorized sharing with Apex Legacy. This change does not add a website form, alter an ad-hosted form, or configure a CRM. Form-level contact choices must match the purposes and recipients described in the policy.
