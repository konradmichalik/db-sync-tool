# Background

What db-sync-tool does during a sync and which systems it supports.

## How a sync runs

1. **Configuration**: origin and target systems come from a config file, a hosts file or CLI arguments.
1. **Credential extraction**: for a supported framework, the database credentials are parsed from its configuration file.
1. **Export**: a `mysqldump` is created on the origin system.
1. **Transfer**: the dump file is transferred via SSH/SFTP or rsync.
1. **Import**: the dump is imported on the target system.
1. **Cleanup**: temporary files are removed.

Which systems take part, and in which direction, is decided by the [sync mode](reference/sync-modes.md).

## Supported systems

| System | Version | Guide |
|--------|---------|-------|
| MySQL | >= 5.5 | |
| MariaDB | >= 10.0 | |
| TYPO3 | >= v7.6 | [TYPO3](usage/typo3.md) |
| Symfony | >= v2.8 | [Symfony](usage/symfony.md) |
| Drupal | >= v8.0 | [Drupal](usage/drupal.md) |
| WordPress | >= v5.0 | [WordPress](usage/wordpress.md) |
| Laravel | >= v4.0 | [Laravel](usage/laravel.md) |
