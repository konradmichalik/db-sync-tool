<div align="center">

![db-sync-tool](docs/images/db-sync-tool-example-receiver.gif)

[![PyPI - Python Version](https://img.shields.io/pypi/pyversions/db_sync_tool-kmi)](https://pypi.org/project/db-sync-tool-kmi/)
[![PyPI](https://img.shields.io/pypi/v/db_sync_tool-kmi)](https://pypi.org/project/db-sync-tool-kmi/)
[![PyPI - Downloads](https://img.shields.io/pypi/dm/db-sync-tool-kmi)](https://pypi.org/project/db-sync-tool-kmi/)
[![Downloads](https://static.pepy.tech/badge/db-sync-tool-kmi)](https://pepy.tech/project/db-sync-tool-kmi)

# Db Sync Tool

A Python CLI to synchronize MySQL/MariaDB databases between systems with automatic credential extraction.

[**Explore the docs &raquo;**](https://konradmichalik.github.io/db-sync-tool/)

[Report Bug](https://github.com/konradmichalik/db-sync-tool/issues/new) ·
[Request Feature](https://github.com/konradmichalik/db-sync-tool/issues/new) ·
[Latest Release](https://github.com/konradmichalik/db-sync-tool/releases/latest)

</div>

## ✨ Features

* Sync databases from and to remote systems via SSH
* Proxy mode for transfers between isolated environments
* Automatic credential extraction from PHP frameworks
  * TYPO3, Symfony, Drupal, WordPress, Laravel
* Auto-discovery configuration for quick syncs
* Host protection to prevent accidental overwrites
* Optimized transfers with gzip compression and rsync

## 🔥 Installation

### Requirements

- Python 3.10 or higher
- SSH access to remote systems (if syncing remotely)
- MySQL or MariaDB client installed

### pip

```bash
pip install db-sync-tool-kmi
```

Install from [PyPI](https://pypi.org/project/db-sync-tool-kmi/), then check with `db_sync_tool --version`.

### Composer

For PHP framework projects, install via [Packagist](https://packagist.org/packages/kmi/db-sync-tool) and add the Python dependencies:

```bash
composer require kmi/db-sync-tool
pip install -e vendor/kmi/db-sync-tool/
python3 vendor/kmi/db-sync-tool/db_sync_tool
```

## 🚀 Quick start

```bash
# Sync using auto-discovery
db_sync_tool production local

# Or use a config file
db_sync_tool -f config.yaml
```

## 📕 Documentation

Find all configuration options, sync modes, and framework guides in the [official documentation](https://konradmichalik.github.io/db-sync-tool/).

## 🧑‍💻 Contributing

Please have a look at [`CONTRIBUTING.md`](CONTRIBUTING.md).

## ⭐ License

This project is licensed under the MIT License.
