---
title: Namecheap
description: Guide to configuring and using the built-in Namecheap domain registrar plugin in Billmora.
---

# Namecheap

**Namecheap** is a built-in automated registrar plugin that connects Billmora to the official Namecheap XML API for real-time domain checks, registrations, transfers, renewals, nameserver management, WHOIS privacy, transfer locks, and bulk TLD pricing sync.

## Prerequisites

1. A Namecheap account (or Sandbox account for testing) with **API access enabled** under **Profile → Tools → Business & Dev Tools → Namecheap API Access**.
2. Your Billmora server's outbound IP address added to the **Whitelisted IPs** list in your Namecheap API settings.
3. Sufficient account balance for domain registrations, transfers, and renewals.

## Configuration

Go to **Admin Area → Plugins → Registrars**, create a new instance using the **Namecheap** provider, and configure:

| Field | Required | Description |
| :--- | :---: | :--- |
| **API User** | ✅ | Your Namecheap API username. |
| **API Key** | ✅ | Your Namecheap API key. |
| **Account Username (Optional)** | | Leave blank to default to **API User**. Only needed when acting on behalf of another Namecheap account. |
| **Whitelisted Client IP** | ✅ | The server IP address whitelisted in Namecheap API settings. |
| **Sandbox Mode** | | Enable to connect to `api.sandbox.namecheap.com` for testing. Keep disabled in production. |
| **Enable Free WHOIS Privacy** | | Automatically passes `AddFreeWhoisguard=yes` and `WGEnabled=yes` during eligible registrations (enabled by default). |
| **Default Nameservers (Optional)** | | One nameserver per line. Used during registration if the client does not specify custom nameservers (requires at least 2 entries). |

Click **Test Connection** to verify credentials and IP whitelisting via `namecheap.users.getBalances`.

## Features

- **Automated Lifecycle**: Registers domains for the exact purchased duration (`years`), initiates transfers with the client's EPP code, and processes renewals automatically when invoices are paid.
- **Pre-Cart Validation (`ValidatesBeforeCart`)**: Checks real-time availability before adding to cart, blocks already-registered and premium domains on flat TLD pricing, and validates EPP codes and registration status on transfers.
- **Strict Contact Validation**: Reads registrant details from the client's billing profile (`first_name`, `last_name`, `email`, address, city, state, postal code, 2-letter ISO country, and phone normalized to Namecheap's `+{country_code}.{digits}` EPP format). Fails fast with a clear error message if required billing details are missing.
- **Multi-Part TLD Support**: Splits SLD and TLD accurately for extensions such as `co.id`, `com.au`, and `co.uk`.
- **Transfer & Expiry Sync**: `syncStatus()` checks `namecheap.domains.transfer.getStatus` for `pending_transfer` orders and parses Namecheap's `MM/DD/YYYY` expiration dates cleanly.
- **Client Area Actions**:
  - Toggle **WHOIS Privacy** via `namecheap.whoisguard.enable` / `disable`.
  - Toggle **Registrar Lock** via `namecheap.domains.setRegistrarLock`.
  - **Request EPP Code** notice (Namecheap does not expose EPP codes directly over its API).
- **Bulk TLD Pricing Sync (`SyncsTldPricing`)**: Import and update 1-year wholesale pricing across currencies from **Admin Area → TLDs → Sync Pricing** with markup, rounding, and preview controls.

::: tip Note on Production Logs
All API requests are sent via `POST` form payloads, and sensitive values (`ApiKey`, `ApiUser`, `UserName`, `EPPCode`, and client contact PII) are automatically redacted from logs and error messages.
:::
