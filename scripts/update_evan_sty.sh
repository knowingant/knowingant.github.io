#!/usr/bin/env bash
# Replace texmf/.../evan.sty with Evan Chen's upstream version, pinned to a
# commit of https://github.com/vEnhance/dotfiles. Its first line records which.
#
#   ./scripts/update_evan_sty.sh           # latest commit on main
#   ./scripts/update_evan_sty.sh 258c670   # a specific commit
#
# Review with `git diff`, rebuild a handout or two, and commit.

set -eo pipefail

repo_root=$(cd "$(dirname "$0")/.." && pwd)
dest="$repo_root/texmf/tex/latex/mypackage/evan.sty"
path=texmf/tex/latex/evan/evan.sty
ref=${1:-main}

sha=$(curl -fsSL "https://api.github.com/repos/vEnhance/dotfiles/commits?path=$path&sha=$ref&per_page=1" \
  | python3 -c 'import json,sys; c=json.load(sys.stdin); print(c[0]["sha"] if c else "")')
if [[ -z "$sha" ]]; then
  echo "No upstream evan.sty found at '$ref'" >&2
  exit 1
fi

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
{
  echo "% Pinned: vEnhance/dotfiles@$sha (scripts/update_evan_sty.sh)"
  curl -fsSL "https://raw.githubusercontent.com/vEnhance/dotfiles/$sha/$path"
} > "$tmp"

old=$(head -1 "$dest" 2>/dev/null | sed -n 's/^% Pinned: vEnhance\/dotfiles@\([0-9a-f]*\).*/\1/p')
cp "$tmp" "$dest"
echo "evan.sty: ${old:-unpinned} -> $sha"
