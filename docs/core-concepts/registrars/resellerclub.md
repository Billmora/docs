---
title: ResellerClub
description: Guide to configuring and using the built-in ResellerClub (LogicBoxes) domain registrar plugin in Billmora.
---

# ResellerClub

**ResellerClub** is a built-in automated registrar plugin that connects Billmora to the ResellerClub (LogicBoxes) HTTP API v1 for real-time domain checks, registrations, transfers, renewals, suspension/unsuspension, nameserver management, WHOIS privacy, transfer locks, EPP code retrieval, and bulk TLD pricing sync.

## Prerequisites

1. A ResellerClub account (or ResellerClub Demo/Sandbox account for testing) with API access enabled under **Settings → PRO-SUITE → API Settings → API Key** in your Reseller Control Panel.
2. Your Billmora server's outbound IP address added to the **Whitelisted IPs** list under **Settings → PRO-SUITE → API Settings**.
3. Sufficient account balance (advance account funds) for domain registrations, transfers, and renewals.

## Configuration

Go to **Admin Area → Plugins → Registrars**, create a new instance using the **ResellerClub** provider, and configure:

| Field | Required | Description |
| :--- | :---: | :--- |
| **Reseller ID (auth-userid)** | ✅ | Your ResellerClub / LogicBoxes Reseller ID. |
| **API Key** | ✅ | Your API Key generated under **Settings → PRO-SUITE → API Settings → API Key** in the ResellerClub Control Panel. |
| **Sandbox / Test Mode** | | Enable to connect to `https://test.httpapi.com/api` for testing. Keep disabled in production (`https://httpapi.com/api`). |
| **Enable Privacy Protection on Order** | | Requests WHOIS privacy protection on eligible registrations and transfers (disabled by default). |
| **Default Nameservers (Optional)** | | One nameserver per line (at least 2 entries). Used during registration if the client does not specify custom nameservers. |

Click **Test Connection** to verify credentials and IP whitelisting via `GET /resellers/details.json`.

## Features

- **Automated Lifecycle**: Registers domains via `/domains/register.json`, initiates transfers via `/domains/transfer.json`, renews via `/domains/renew.json`, and suspends/unsuspends orders via `/orders/suspend.json` and `/orders/unsuspend.json`.
- **Pre-Cart Validation (`ValidatesBeforeCart`)**: Checks real-time availability via `/domains/available.json` before adding to cart, blocks unavailable/already-registered domains on registration, and validates EPP code presence/length and registration status on transfers.
- **Customer & Contact Sync**: Automatically resolves an existing ResellerClub customer by email (`/customers/details.json`) or creates one (`/customers/signup.json`), and resolves or creates the default registrant contact (`/contacts/default.json` / `/contacts/add.json`). Fails fast with a clear error message if required client billing fields are missing.
- **Phone Formatting**: Normalizes the client's phone number into LogicBoxes' `[phone-cc, phone]` format using the 2-letter ISO country code (or international `+{cc}.{digits}` format).
- **Repeated Nameserver Parameters**: Serializes `ns` parameters using repeated keys (`ns=ns1&ns=ns2`) as required by the LogicBoxes HTTP API.
- **Status & Expiry Sync**: `syncStatus()` fetches `/domains/details.json` (`options=All`) to sync order status, UTC expiry timestamp (`endtime`), transfer lock state, WHOIS privacy flag, and nameservers.
- **Client Area Actions**:
  - Toggle **Domain Transfer Lock** via `/domains/enable-theft-protection.json` / `/domains/disable-theft-protection.json`.
  - Toggle **WHOIS Privacy** via `/domains/modify-privacy-protection.json`.
  - **View EPP Code** (`domsecret`) via `/domains/details.json` (`options=OrderDetails`).
- **Bulk TLD Pricing Sync (`SyncsTldPricing`)**: Import and update 1-year wholesale pricing across currencies from **Admin Area → TLDs → Sync Pricing** using `/resellers/details.json`, `/products/category-keys-mapping.json`, and `/products/reseller-cost-price.json` (`addnewdomain`, `addtransferdomain`, and `renewdomain`). Empty groups, wildcard entries (e.g., `*.name`), and sandbox demo keys (`personalizeddemo`, `demo*`) are skipped automatically.

::: tip Note on Production Logs & Security
Sensitive credentials and PII (`api-key`, `auth-userid`, `auth-password`, `passwd`, `auth-code`, `domsecret`, `email`, `username`, `phone`, `address-line-1`, and `address-line-2`) are automatically redacted from logs and error messages.
:::

::: warning Cloudflare WAF Blocks
If your server receives an `HTTP 403` blocked by Cloudflare before reaching the ResellerClub API, verify your server's outbound IP network or contact ResellerClub support.
:::
