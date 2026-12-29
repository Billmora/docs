---
title: ResellerClub
description: Guide to configuring and using the built-in ResellerClub domain registrar in Billmora.
---

# ResellerClub

The **ResellerClub** integration automates domain registration, transfers, renewals, and everyday domain management directly from Billmora.

## Prerequisites

1. A ResellerClub account (or Demo/Sandbox account for testing) with an API Key from **Settings → PRO-SUITE → API Settings → API Key**.
2. Your Billmora server's outbound IP address added to the **Whitelisted IPs** list under **Settings → PRO-SUITE → API Settings**.
3. Sufficient account balance to cover domain orders and renewals.

## Setting Up ResellerClub in Billmora

1. Navigate to **Admin Area** > **Plugins** > **Registrars**.
2. Create a new instance and choose **ResellerClub**.
3. Fill in your configuration:
   - **Reseller ID**: Your ResellerClub account ID.
   - **API Key**: The API Key generated in your ResellerClub Control Panel.
   - **Sandbox / Test Mode**: Turn on for testing, and keep off for live orders.
   - **Default Nameservers (Optional)**: Enter one nameserver per line (at least 2). Required if you do not set global default nameservers in **Settings → General → Domain**.
4. Click **Test Connection** to confirm everything works.

## Features

- **Automated Orders & Renewals**: Registers, transfers, renews, suspends, and unsuspends domains automatically as invoices and account statuses change.
- **Availability Check Before Checkout**: Checks domain availability before clients add a domain to the cart.
- **Automatic Customer Sync**: Reuses or creates the client's contact profile using their Billmora billing details.
- **TLD Pricing Sync**: Import and update domain prices in bulk from **Admin Area** > **TLDs** > **Sync Pricing**.
- **Client Domain Management**:
  - Manage up to 5 **Nameservers** or reset to your configured defaults with **Use Default Nameservers**.
  - Manage **DNS Records** and **Domain Forwarding**.
  - Register and manage **Child Nameservers** (private glue records).
  - View **WHOIS** status, dates, nameservers, and contact details.
  - Toggle **Domain Transfer Lock** and view the domain **EPP Code**.

::: tip Default Nameservers Requirement
When registering a new domain with ResellerClub, at least 2 nameservers must be configured either in the plugin's **Default Nameservers** field or in **Admin Area** > **Settings** > **General** > **Domain**.
:::
