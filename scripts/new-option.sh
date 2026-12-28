#!/usr/bin/env bash
# Starts a new front-end option from the current default one:
#   scripts/new-option.sh b
# copies _layouts, _includes and _sass to _variants/b/ and writes _config.b.yml.
# Preview it with:
#   bundle exec jekyll serve --config _config.yml,_config.b.yml --port 4001

set -euo pipefail
cd "$(dirname "$0")/.."

name="${1:-}"
if [[ ! "$name" =~ ^[a-z0-9-]+$ ]]; then
  echo "Usage: scripts/new-option.sh <name>   (lowercase letters, digits and dashes)" >&2
  exit 1
fi
if [[ -e "_variants/$name" || -e "_config.$name.yml" ]]; then
  echo "Option '$name' already exists." >&2
  exit 1
fi

mkdir -p "_variants/$name"
for part in layouts includes sass; do
  cp -R "_$part" "_variants/$name/$part"
done
cat > "_config.$name.yml" <<EOF
# Front-end option "$name". Use together with _config.yml; see the README.
layouts_dir: _variants/$name/layouts
includes_dir: _variants/$name/includes
sass:
  sass_dir: _variants/$name/sass
destination: _previews/$name
disable_disk_cache: true # options would otherwise share one cache
EOF
echo "Created _variants/$name/ and _config.$name.yml. Preview with:"
echo "  bundle exec jekyll serve --config _config.yml,_config.$name.yml --port 4001"
