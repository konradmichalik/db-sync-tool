# Configuration

Every setting of db-sync-tool, given as command line arguments or in configuration files (YAML or JSON).

| Page | What's inside |
|------|---------------|
| [Auto-discovery](configuration/auto-discovery.md) | Global hosts, project configs, lookup order, merging, protected hosts, interactive mode |
| [Config file reference](configuration/config-file.md) | The full configuration file, common configurations, table filtering, file formats |
| [Authentication](configuration/authentication.md) | SSH agent, SSH key, password, jump hosts, host key verification |
| [Advanced options](configuration/advanced.md) | Scripts, logging, dump directory, cleanup, linked and protected hosts, jump host, console commands |

## Configuration methods

| Method | Best For |
|--------|----------|
| [Auto-Discovery](configuration/auto-discovery.md) | Quick, repeated syncs with predefined hosts |
| [Config Files](configuration/config-file.md) | Complex setups, CI/CD pipelines |
| [CLI Arguments](reference/cli.md) | One-off syncs, scripting |

## Quick Example

### Using a Config File

```yaml
# config.yaml
type: TYPO3
origin:
  host: prod.example.com
  user: deploy
  path: /var/www/html/typo3conf/LocalConfiguration.php
target:
  path: /var/www/local/typo3conf/LocalConfiguration.php
ignore_table:
  - cache_*
  - sys_log
```

```bash
db_sync_tool -f config.yaml
```

### Using Auto-Discovery

```bash
# With global hosts configured
db_sync_tool production local

# Interactive selection
db_sync_tool
```

### Using CLI Arguments

```bash
db_sync_tool \
    --type TYPO3 \
    --origin-host prod.example.com \
    --origin-user deploy \
    --origin-path /var/www/html/typo3conf/LocalConfiguration.php \
    --target-path /var/www/local/typo3conf/LocalConfiguration.php
```

## Key Configuration Sections

### Origin & Target

Every sync requires an **origin** (source) and **target** (destination):

```yaml
origin:
  host: remote.example.com  # SSH host (makes this remote)
  user: ssh_user           # SSH user
  path: /path/to/config    # Framework config path
target:
  path: /local/path/to/config  # No host = local
```

### Framework Type

Specify the framework for automatic credential extraction:

```yaml
type: TYPO3  # or Symfony, Drupal, WordPress, Laravel
```

If omitted, the tool attempts to detect the framework from the file path.

### Ignore Tables

Exclude tables from the sync (supports wildcards):

```yaml
ignore_table:
  - cache_*
  - sessions
  - logs
```

### Truncate Tables

Clear tables before import:

```yaml
truncate_table:
  - user_sessions
```
