#!/bin/zsh
# Build one handout and put its PDF next to the source:
#   ./scripts/publish_handout.sh handouts/vieta/vieta.tex  ->  handouts/vieta/vieta.pdf

set -euo pipefail

if (( $# != 1 )); then
  echo "Usage: $0 path/to/file.tex" >&2
  exit 1
fi

src=$1
if [[ ! -f "$src" ]]; then
  echo "Missing source file: $src" >&2
  exit 1
fi

if ! command -v latexmk >/dev/null 2>&1; then
  echo "latexmk is required" >&2
  exit 1
fi

src_dir=$(cd "$(dirname "$src")" && pwd)
src_file=$(basename "$src")
base_name=$(basename "$src_file" .tex)
build_dir=$(mktemp -d)
trap 'rm -rf "$build_dir"' EXIT

(
  cd "$src_dir"
  latexmk -pdf -interaction=nonstopmode -halt-on-error -output-directory="$build_dir" "$src_file"
)

if [[ ! -f "$build_dir/$base_name.pdf" ]]; then
  echo "Expected PDF was not created: $build_dir/$base_name.pdf" >&2
  exit 1
fi

cp "$build_dir/$base_name.pdf" "$src_dir/$base_name.pdf"
echo "Published handout: $src_dir/$base_name.pdf"
