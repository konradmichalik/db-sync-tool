---
layout: home

hero:
  name: db-sync-tool
  text: Database Synchronization Tool
  tagline: Sync MySQL/MariaDB databases between systems with automatic credential extraction
  actions:
    - theme: brand
      text: Get Started
      link: /getting-started/
    - theme: alt
      text: View on GitHub
      link: https://github.com/konradmichalik/db-sync-tool

features:
  - icon: 🔄
    title: Database Sync
    details: Synchronize MySQL/MariaDB databases between local and remote systems in various modes (receiver, sender, proxy).
    link: /reference/sync-modes
  - icon: 🔐
    title: Auto Credential Extraction
    details: Automatically extract database credentials from popular PHP frameworks like TYPO3, Symfony, Drupal, WordPress, and Laravel.
    link: /getting-started/
  - icon: 🚀
    title: Multiple Sync Modes
    details: Support for receiver, sender, proxy, dump, import, and sync modes for flexible database operations.
    link: /reference/sync-modes
  - icon: 📦
    title: Easy Installation
    details: Install via pip or composer and start syncing databases with a simple configuration file.
    link: /getting-started/installation
  - icon: 🛡️
    title: Host Protection
    details: Protect production databases with the protect flag to prevent accidental overwrites.
    link: /configuration/reference
  - icon: ⚡
    title: Performance Optimized
    details: Optimized mysqldump with gzip compression and rsync transfer for fast synchronization.
    link: /configuration/advanced
---

## Quick Example

```bash
# Install via pip
pip install db-sync-tool-kmi

# Sync database from remote to local
db_sync_tool production local
```

## Supported Frameworks

| Framework | Version | Config File |
|-----------|---------|-------------|
| [TYPO3](usage/typo3.md) | 7.6 - 11.x | `LocalConfiguration.php` or `.env` |
| [TYPO3](usage/typo3.md) | >= 12 | `settings.php` or `.env` |
| [Symfony](usage/symfony.md) | >= 2.8 | `.env` or `parameters.yml` |
| [Drupal](usage/drupal.md) | >= 8.0 | `settings.php` (via drush) |
| [WordPress](usage/wordpress.md) | >= 5.0 | `wp-config.php` |
| [Laravel](usage/laravel.md) | >= 4.0 | `.env` |
