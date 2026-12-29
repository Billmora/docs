---
title: RDASH (RNA.id)
description: Guide to configuring and using the built-in RDASH (RNA.id) domain registrar in Billmora.
---

# RDASH (RNA.id)

The **RDASH (RNA.id)** integration automates domain registration, transfers, renewals, and everyday domain management directly from Billmora.

## Prerequisites

1. An RDASH / RNA.id reseller account (or approved Sandbox account for testing) with an API Key from **Settings → API & Modules**.
2. Your Billmora server's outbound IP address whitelisted in your RDASH dashboard.
3. Sufficient account balance to cover domain orders and renewals.

## Setting Up RDASH in Billmora

1. Navigate to **Admin Area** > **Plugins** > **Registrars**.
2. Create a new instance and choose **Rdash**.
3. Fill in your configuration:
   - **Reseller ID**: Your RDASH / RNA.id Reseller ID.
   - **API Key**: The API Key generated in your RDASH dashboard.
   - **Sandbox / Test Mode**: Turn on for testing, and keep off for live orders.
   - **Default Nameservers (Optional)**: Enter one nameserver per line (2–5 entries). Leave blank if you want new registrations to use the default nameservers set in your RDASH dashboard.
4. Click **Test Connection** to confirm everything works.

## Features

- **Automated Orders & Renewals**: Registers, transfers, renews, suspends, and unsuspends domains automatically as invoices and account statuses change.
- **Availability Check Before Checkout**: Checks whether a domain is available (and blocks unavailable or unsupported premium domains) before a client adds it to the cart.
- **Automatic Customer Sync**: Reuses or creates the client profile using their Billmora billing details.
- **TLD Pricing Sync**: Import and update active domain prices in bulk from **Admin Area** > **TLDs** > **Sync Pricing**.
- **Client Domain Management**:
  - Manage up to 5 **Nameservers** or reset to your configured defaults with **Use Default Nameservers**.
  - Manage **DNS Records** and **Forwarding** *(works effectively when the domain uses your RDASH DNS nameservers)*.
  - Register and manage **Child Nameservers** (private glue records using public IP addresses).
  - View **WHOIS** status, dates, DNSSEC state, and nameservers.
  - Toggle **Registrar Lock** and view the domain **EPP Code**.

::: info Good to Know
To allow clients to use the **Use Default Nameservers** button, configure at least 2 nameservers in the plugin's **Default Nameservers** field or in **Admin Area** > **Settings** > **General** > **Domain**.
:::
