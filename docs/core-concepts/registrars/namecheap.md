---
title: Namecheap
description: Guide to configuring and using the built-in Namecheap domain registrar in Billmora.
---

# Namecheap

The **Namecheap** integration automates domain registration, transfers, renewals, and everyday domain management directly from Billmora.

## Prerequisites

1. A Namecheap account (or Sandbox account for testing) with **API access enabled** under **Profile → Tools → Business & Dev Tools → Namecheap API Access**.
2. Your Billmora server's outbound IP address added to the **Whitelisted IPs** list in your Namecheap API settings.
3. Sufficient account balance to cover domain orders and renewals.

## Setting Up Namecheap in Billmora

1. Navigate to **Admin Area** > **Plugins** > **Registrars**.
2. Create a new instance and choose **Namecheap**.
3. Fill in your configuration:
   - **API User**: Your Namecheap API username.
   - **API Key**: Your Namecheap API key.
   - **Account Username (Optional)**: Leave blank to use the same username as **API User**.
   - **Whitelisted Client IP**: The server IP address you whitelisted in Namecheap.
   - **Sandbox Mode**: Turn on for testing, and keep off for live orders.
   - **Default Nameservers (Optional)**: Enter one nameserver per line (at least 2) if you want new domains to use custom default nameservers. Leave blank to use Namecheap's defaults.
4. Click **Test Connection** to confirm everything works.

## Features

- **Automated Orders & Renewals**: Registers, transfers, and renews domains automatically once invoices are paid.
- **Availability Check Before Checkout**: Checks whether a domain is available (and blocks unavailable or unsupported premium domains) before a client adds it to the cart.
- **TLD Pricing Sync**: Import and update domain prices in bulk from **Admin Area** > **TLDs** > **Sync Pricing**.
- **Client Domain Management**:
  - Manage up to 5 **Nameservers** or reset back to Namecheap defaults with **Use Default Nameservers**.
  - Manage **DNS Records** and **URL Forwarding** *(requires using Namecheap default nameservers)*.
  - Register and manage **Child Nameservers** (private glue records, works with custom nameservers too).
  - View **WHOIS** status, dates, nameservers, and contact details.
  - Toggle **WHOIS Privacy** and **Registrar Lock**.

::: info Good to Know
- Namecheap does not provide EPP/authorization codes automatically; clients who need to transfer a domain out should request it via support.
- To manage **DNS Records** or **Forwarding** in Billmora for a domain using custom nameservers (such as Cloudflare), switch back to **Use Default Nameservers** on the **Nameservers** tab first.
:::
