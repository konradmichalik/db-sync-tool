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

- [**Sync modes**](https://konradmichalik.github.io/db-sync-tool/reference/sync-modes): sync databases from and to remote systems via SSH, proxy between isolated environments, or create and import dumps
- [**Credential extraction**](https://konradmichalik.github.io/db-sync-tool/usage): reads database credentials from TYPO3, Symfony, Drupal, WordPress and Laravel configurations
- [**Auto-discovery**](https://konradmichalik.github.io/db-sync-tool/configuration/auto-discovery): predefined hosts for quick syncs such as `db_sync_tool production local`
- [**Host protection**](https://konradmichalik.github.io/db-sync-tool/configuration/auto-discovery#protected-hosts): prevents accidental overwrites of protected systems
- [**Optimized transfers**](https://konradmichalik.github.io/db-sync-tool/reference/cli#transfer-options): gzip-compressed dumps, transferred via SFTP or, with `--use-rsync`, via rsync
- [**Dump handling**](https://konradmichalik.github.io/db-sync-tool/configuration/advanced): keep dumps as backups, clean up old ones, optional log file

## 🔥 Installation

### Requirements

- Python 3.10 or higher
- SSH access to remote systems (if syncing remotely)
- MySQL or MariaDB client installed

### pip

```bash
pip install db-sync-tool-kmi
```

Install from [PyPI](https://pypi.org/project/db-sync-tool-kmi/), then check with `db_sync_tool --help`.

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

## 📚 Documentation

| Chapter | What's inside |
|---------|---------------|
| [Usage](https://konradmichalik.github.io/db-sync-tool/usage) | Syncing from the command line, a configuration file or predefined hosts, shell completion, and one guide per framework |
| [Configuration](https://konradmichalik.github.io/db-sync-tool/configuration) | Auto-discovery, the config file reference, SSH authentication and advanced options |
| [Reference](https://konradmichalik.github.io/db-sync-tool/reference) | Every CLI argument and option, and the sync modes |
| [Migration](https://konradmichalik.github.io/db-sync-tool/migration) | Upgrading to v3.0: breaking changes, new features, checklist |
| [Background](https://konradmichalik.github.io/db-sync-tool/background) | How a sync runs and which databases and frameworks are supported |

## 🧑‍💻 Contributing

Please have a look at [`CONTRIBUTING.md`](CONTRIBUTING.md).

## ⭐ License

This project is licensed under the MIT License.
