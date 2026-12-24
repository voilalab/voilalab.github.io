#!/usr/bin/env bash
# Installs scripts/pre-commit as the repository's local pre-commit hook.
# Respects GitButler-managed hooks by installing to .git/hooks/pre-commit-user.

set -euo pipefail

REPO_ROOT=$(git rev-parse --show-toplevel)
HOOKS_DIR=$(git rev-parse --git-path hooks)
SOURCE_HOOK="$REPO_ROOT/scripts/pre-commit"

chmod +x "$SOURCE_HOOK"
mkdir -p "$HOOKS_DIR"

TARGET="$HOOKS_DIR/pre-commit"
if [ -f "$TARGET" ] && grep -q "GITBUTLER_MANAGED_HOOK" "$TARGET"; then
  TARGET="$HOOKS_DIR/pre-commit-user"
fi

if [ -e "$TARGET" ] && [ ! -L "$TARGET" ]; then
  echo "Refusing to overwrite existing non-symlink hook at $TARGET." >&2
  echo "Inspect it and either remove it or call '$SOURCE_HOOK' from it manually." >&2
  exit 1
fi

ln -sf "$SOURCE_HOOK" "$TARGET"
echo "Installed pre-commit hook: $TARGET -> $SOURCE_HOOK"
