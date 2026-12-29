---
title: Registrars
description: Guide to Domain Registrars in Billmora.
---

# Registrars

**Registrar Plugins** allow Billmora to register, transfer, renew, and manage domain names automatically by connecting to third-party domain providers.

When a client orders a domain, Billmora talks to the active Registrar plugin to execute the registration logic. The plugin also handles syncing domain expiry dates, managing nameservers, and updating WHOIS contact information.

## Built-in Registrars

Billmora includes the following built-in registrar plugins out of the box:

- **[Namecheap](./registrars/namecheap)**: Official API integration supporting automated domain registration, transfers, renewals, multi-part TLDs (e.g., `co.id`), free WhoisGuard privacy toggle, transfer lock toggle, real-time pre-cart validation (`ValidatesBeforeCart`), and wholesale TLD pricing sync (`SyncsTldPricing`).
- **[ResellerClub](./registrars/resellerclub)**: LogicBoxes HTTP API v1 integration supporting automated domain registration, transfers, renewals, suspension/unsuspension, customer & contact sync, WHOIS privacy toggle, transfer lock toggle, EPP code retrieval, real-time pre-cart validation (`ValidatesBeforeCart`), and wholesale TLD pricing sync (`SyncsTldPricing`).
- **[Handreg](./registrars/handreg)**: A manual registrar module. This plugin does not connect to any external API. Instead, it acts as a placeholder that allows clients to place domain orders in Billmora, which prompts the administrator to manually register the domain at their preferred provider and activate the domain in Billmora.

You can also install additional third-party Registrar plugins. Once installed and activated, you can configure them in **Admin Area** > **Plugins** > **Registrars**.

## Configuring TLDs

After setting up a Registrar instance, you must assign it to your Top-Level Domains (TLDs).
1. Go to **Admin Area** > **TLDs**.
2. Create or edit a TLD (e.g., `com`, `co.id`), **or** click **Sync Pricing** to import wholesale pricing directly from a supported registrar such as Namecheap or ResellerClub.
3. Select the target Registrar from the dropdown.

Now, all registrations for that TLD will be routed to that specific Registrar plugin.
