---
title: Registrars
description: Guide to Domain Registrars in Billmora.
---

# Registrars

**Registrar Plugins** allow Billmora to register, transfer, renew, and manage domain names automatically by connecting to third-party domain providers.

When a client orders a domain, Billmora sends the request to the active Registrar plugin. The plugin also helps keep domain expiry dates, nameservers, DNS records, and contact information up to date.

## Built-in Registrars

Billmora includes the following built-in registrar plugins out of the box:

- **[Namecheap](./registrars/namecheap)**: Automates domain registration, transfers, renewals, nameservers, DNS records, URL forwarding, private nameservers, WHOIS viewing, transfer lock, WHOIS privacy, and TLD pricing sync.
- **[ResellerClub](./registrars/resellerclub)**: Automates domain registration, transfers, renewals, nameservers, DNS records, domain forwarding, private nameservers, WHOIS viewing, transfer lock, EPP code lookup, and TLD pricing sync.
- **[RDASH (RNA.id)](./registrars/rdash)**: Automates domain registration, transfers, renewals, nameservers, DNS records, forwarding, private nameservers, WHOIS viewing, transfer lock, EPP code lookup, and TLD pricing sync.
- **[Handreg](./registrars/handreg)**: A manual registrar option. It does not connect to any external provider—orders are placed in Billmora so administrators can process them manually at their preferred registrar. API-only management menus (Nameservers, DNS, Forwarding, Child Nameservers, WHOIS) are hidden automatically.

You can also install additional third-party Registrar plugins. Once installed and activated, you can configure them in **Admin Area** > **Plugins** > **Registrars**.

## Configuring TLDs

After setting up a Registrar instance, assign it to your Top-Level Domains (TLDs):

1. Go to **Admin Area** > **TLDs**.
2. Create or edit a TLD (e.g., `com`, `co.id`), **or** click **Sync Pricing** to import domain pricing directly from a supported registrar.
3. Select the target Registrar from the dropdown.

All future registrations for that TLD will be routed to that Registrar plugin.
