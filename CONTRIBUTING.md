# Contributing

Thank you for your interest in contributing to db-sync-tool!

## Requirements

- Python 3.10 or higher
- Docker, for the integration tests
- Node.js, for the documentation

## Preparation

```bash
git clone https://github.com/konradmichalik/db-sync-tool.git
cd db-sync-tool
pip install -r requirements.txt
pip install -e .
```

## Run linters

```bash
pipx run ruff check .
pipx run ruff check . --fix
```

## Run static code analysis

```bash
pipx run mypy db_sync_tool/
```

## Run tests

```bash
./tests/run-unit-tests.sh          # unit tests, fast, no Docker
./tests/run-integration-tests.sh   # integration tests, requires Docker
./tests/run-unit-tests.sh --cov    # with coverage
```

## Build the documentation

The documentation in `docs/` is built with [VitePress](https://vitepress.dev/) and deployed to GitHub Pages when a push to `main` changes `docs/`, `package.json` or the deploy workflow.

```bash
npm install
npm run docs:dev     # local dev server
npm run docs:build   # production build
```

Pages follow the chapter catalog indexed in [docs/README.md](docs/README.md); the sidebar lives in `docs/.vitepress/config.ts`. Pages under `docs/development/` stay on GitHub and are not published.

| Guide | What's inside |
|-------|---------------|
| [Testing](docs/development/testing.md) | Test options, structure, Docker architecture, writing tests |
| [Release](docs/development/release.md) | Quick and manual release, verification, version numbering |

## Submit a pull request

Create a branch from `main`, follow the existing code style and run linters and tests before you push. Commit with [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`). Update the matching page in [docs/](docs/README.md) in the same pull request when a change affects an option, a sync mode or a framework.

GitHub Actions checks every pull request: unit and integration tests on Python 3.10 to 3.14, `ruff check` and mypy; `ruff format --check` runs too but does not block. The documentation check runs `check-docs` and markdownlint over every Markdown file. Questions go into an [issue](https://github.com/konradmichalik/db-sync-tool/issues).
