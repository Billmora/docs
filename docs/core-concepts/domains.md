---
title: Domains
description: Managing domain registration, TLDs, and pricing rules.
---

# Domains & TLDs

In addition to regular hosting products, Billmora has a built-in **Domains** registration and management system. Registrar Plugins handle the workflow for domain registration, renewal, and transfer.

To sell domain names, you must first configure **TLDs** (Top-Level Domains).

## Managing TLDs

A TLD is the extension of a domain, such as `.com`, `.net`, or `.id`. In the TLDs menu, you can configure registration rules, default Registrar Plugins, and pricing for each extension.

### Field Glossary

| Field | Description |
| :--- | :--- |
| **TLD** | Top-level domain extension without a leading dot (e.g. `com`, `net`, `co.id`). |
| **Minimum Years** | Minimum number of years for registration. |
| **Maximum Years** | Maximum number of years for registration. |
| **Grace Period (Days)** | Number of days after expiration before the domain enters redemption. |
| **Redemption Period (Days)** | Number of days after grace period before the domain is terminated. |
| **Default Registrar Plugin** | Select the default Registrar Plugin for this TLD. If set to *None*, domains must be processed manually. |
| **Status** | Set whether this TLD is visible in the store. |

### Pricing by Currency

You must define register, transfer, and renew pricing for each currency separately.

| Field | Description |
| :--- | :--- |
| **Currency** | The currency for these prices. |
| **Enabled** | Toggle to enable pricing for this currency. |
| **Register Price** | Price to register a new domain. |
| **Transfer Price** | Price to transfer an existing domain. |
| **Renew Price** | Price to renew the domain. |

### Syncing TLD Pricing from a Registrar

For registrar plugins that implement `SyncsTldPricing` (such as **Namecheap**, **ResellerClub**, and **RDASH**), you can import and update pricing in bulk via **Admin Area > TLDs > Sync Pricing**:

1. Select an active registrar, markup type/value (percentage or fixed), rounding rule, target currencies, and default visibility status for newly discovered TLDs.
2. Click **Fetch & Preview** to inspect wholesale 1-year rates alongside calculated final prices across your selected currencies (converted via each currency's `base_rate`).
3. Choose the TLDs to import/update (**Select All**, **Select New**, or individual checkboxes) and click **Sync Selected TLDs**.

## Domain Lifecycle

Domains in Billmora have statuses such as *Active*, *Expired*, *Cancelled*, and *Pending Transfer*. Billmora's automation will ensure renewal invoices are created according to your *Automation Settings*. If the client does not pay, the domain will enter the **Grace Period**, followed by the **Redemption Period**, before ultimately being terminated at the Registrar Plugin.
