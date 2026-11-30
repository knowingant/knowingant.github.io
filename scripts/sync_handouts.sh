#!/bin/zsh
# Rebuild handout PDFs whose sources changed since the PDF was last built.
# A handout is stale when its .tex, or an image/style/bib file in its folder,
# is newer than its PDF. Pass --force to rebuild every handout.
#
#   ./scripts/sync_handouts.sh            # only stale handouts
#   ./scripts/sync_handouts.sh --force    # everything

set -euo pipefail

repo_root=$(cd "$(dirname "$0")/.." && pwd)
source_dir="$repo_root/handouts"
publish_script="$repo_root/scripts/publish_handout.sh"

force=0
case "${1:-}" in
  "") ;;
  --force) force=1 ;;
  *) echo "Usage: $0 [--force]" >&2; exit 1 ;;
esac

is_stale() {
  local tex=$1
  local pdf=${tex%.tex}.pdf
  [[ ! -f "$pdf" ]] && return 0
  [[ -n $(find "$(dirname "$tex")" -type f -newer "$pdf" \
    \( -name '*.tex' -o -name '*.png' -o -name '*.jpg' -o -name '*.jpeg' \
       -o -name '*.sty' -o -name '*.bib' \) -print -quit) ]]
}

built=0
failures=()

while IFS= read -r tex_file; do
  if (( ! force )) && ! is_stale "$tex_file"; then
    continue
  fi
  built=$((built + 1))
  if ! "$publish_script" "$tex_file"; then
    failures+=("$tex_file")
  fi
done < <(find "$source_dir" -type f -name '*.tex' | sort)

echo "Rebuilt $built handout(s)."

if (( ${#failures[@]} > 0 )); then
  echo >&2
  echo "Handout sync finished with failures:" >&2
  for tex_file in "${failures[@]}"; do
    echo "  $tex_file" >&2
  done
  exit 1
fi
