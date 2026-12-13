# Usage

How to run a sync from the command line, a configuration file or predefined hosts; the framework guides cover credential extraction.

| Page | What's inside |
|------|---------------|
| [TYPO3](usage/typo3.md) | `LocalConfiguration.php`, `settings.php` and `.env` support, common ignore tables |
| [Symfony](usage/symfony.md) | `.env` (>= 3.4) and `parameters.yml` (<= 2.8), complete example |
| [WordPress](usage/wordpress.md) | `wp-config.php` format, complete example |
| [Drupal](usage/drupal.md) | Credentials from `settings.php`, with Drush as fallback, common ignore tables |
| [Laravel](usage/laravel.md) | `.env` format, common ignore tables |

## Sync with command-line arguments

Most sync features can be declared via command line arguments, here without credential extraction from a framework. An example for [receiver mode](reference/sync-modes.md#receiver):

```bash
db_sync_tool \
    --origin-host <ORIGIN_HOST> \
    --origin-user <ORIGIN_USER> \
    --origin-db-name <ORIGIN_DB_NAME> \
    --origin-db-user <ORIGIN_DB_USER> \
    --origin-db-password <ORIGIN_DB_PASSWORD> \
    --target-db-name <TARGET_DB_NAME> \
    --target-db-user <TARGET_DB_USER> \
    --target-db-password <TARGET_DB_PASSWORD>
```

## Sync with a configuration file

For reusability, put all sync details into a configuration file.

YAML is recommended:

```bash
db_sync_tool -f config.yaml
```

```yaml
# config.yaml
target:
  db:
    name: local_db
    host: localhost
    user: db_user
    password: db_password
origin:
  host: remote.example.com
  user: ssh_user
  db:
    name: remote_db
    host: localhost
    user: db_user
    password: db_password
```

<details>
<summary>The same configuration as JSON</summary>

```bash
db_sync_tool -f config.json
```

```json
{
  "target": {
    "db": {
      "name": "local_db",
      "host": "localhost",
      "user": "db_user",
      "password": "db_password"
    }
  },
  "origin": {
    "host": "remote.example.com",
    "user": "ssh_user",
    "db": {
      "name": "remote_db",
      "host": "localhost",
      "user": "db_user",
      "password": "db_password"
    }
  }
}
```

</details>

## Sync with auto-discovery

For faster workflows, use [auto-discovery configuration](configuration/auto-discovery.md):

```bash
# Define hosts in ~/.db-sync-tool/hosts.yaml
# Then sync with just:
db_sync_tool production local
```

## Enable shell completion

db-sync-tool supports shell completion for bash, zsh, fish and PowerShell:

```bash
db_sync_tool --install-completion
```

Restart the shell; `db_sync_tool --config<TAB>` then completes to `--config-file`.

## Common options

| Option | Short | Description |
|--------|-------|-------------|
| `--config-file` | `-f` | Path to configuration file |
| `--verbose` | `-v` | Enable verbose output (`-v`) or debug output (`-vv`) |
| `--dry-run` | `-dr` | Testing process without running database export, transfer or import |
| `--yes` | `-y` | Skip user confirmation for database import |

See [CLI Reference](reference/cli.md) for all options.
