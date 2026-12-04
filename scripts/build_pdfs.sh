#!/usr/bin/env bash
# Compile every tracked .tex file to a PDF next to it. CI runs this before
# building the site (.github/workflows/pages.yml), so handout PDFs are never
# committed: only their sources are.
#
#   ./scripts/build_pdfs.sh                         # every tracked .tex
#   ./scripts/build_pdfs.sh handouts/vieta/vieta.tex  # just these
#
# Custom packages come from texmf/ in this repo, latexmk rules (Asymptote)
# from latexmkrc.
#
# Finished PDFs are kept in .pdf-cache/ under a fingerprint of everything
# that goes into them: the files in the handout's folder, texmf/, latexmkrc,
# and the TeX Live and Asymptote versions. A handout whose fingerprint is
# unchanged is copied from the cache instead of recompiled. CI saves the
# cache between runs.

set -eo pipefail

repo_root=$(cd "$(dirname "$0")/.." && pwd)
cd "$repo_root"

export TEXMFHOME="$repo_root/texmf"

if (( $# > 0 )); then
  sources=("$@")
else
  sources=()
  while IFS= read -r f; do sources+=("$f"); done \
    < <(git ls-files '*.tex' | grep -v '^texmf/')
fi

cache_dir="$repo_root/.pdf-cache"
mkdir -p "$cache_dir"

# Hash of the listed files' paths and contents (tracked or not, not ignored).
hash_files() {
  git ls-files -co --exclude-standard -- "$@" | sort | while IFS= read -r f; do
    [[ -f "$f" ]] && echo "$f $(git hash-object "$f")"
  done
}
shared=$( {
  hash_files texmf latexmkrc
  pdflatex --version | sed -n 1p
  asy --version 2>&1 | sed -n 1p
} | git hash-object --stdin)

failures=()
used=()
built=0
for src in "${sources[@]}"; do
  dir=$(dirname "$src")
  base=$(basename "$src" .tex)
  key=$( { echo "$shared $src"; hash_files "$dir"; } | git hash-object --stdin)
  used+=("$key.pdf")
  if [[ -f "$cache_dir/$key.pdf" ]]; then
    cp "$cache_dir/$key.pdf" "$dir/$base.pdf"
    echo "cached: $src"
    continue
  fi
  build_dir=$(mktemp -d)
  echo "::group::$src"
  if (cd "$dir" && latexmk -pdf -interaction=nonstopmode -halt-on-error \
        -r "$repo_root/latexmkrc" -output-directory="$build_dir" "$base.tex") \
        > "$build_dir/latexmk.out" 2>&1 \
     && [[ -f "$build_dir/$base.pdf" ]]; then
    cat "$build_dir/latexmk.out"
    cp "$build_dir/$base.pdf" "$dir/$base.pdf"
    cp "$build_dir/$base.pdf" "$cache_dir/$key.pdf"
    built=$((built + 1))
  else
    cat "$build_dir/latexmk.out"
    failures+=("$src")
    # The gist of the error, as a GitHub annotation (readable without
    # signing in, unlike the full log): TeX's "!" lines plus context, and
    # error lines from latexmk and Asymptote.
    msg=$( { grep -A3 '^!' "$build_dir/$base.log" 2>/dev/null
             grep -iE 'error|not found|cannot|undefined' "$build_dir/latexmk.out"
           } | awk 'NR <= 40 {printf "%s%%0A", substr($0, 1, 200)}')
    echo "::error file=$src,title=LaTeX build failed::${msg:-see log}"
  fi
  echo "::endgroup::"
  rm -rf "$build_dir"
done

# After a full build, drop cached PDFs no handout uses any more.
if (( $# == 0 )); then
  for f in "$cache_dir"/*.pdf; do
    [[ -e "$f" ]] || continue
    [[ " ${used[*]} " == *" $(basename "$f") "* ]] || rm -f "$f"
  done
fi

echo "Compiled $built, reused $(( ${#sources[@]} - built - ${#failures[@]} )) of ${#sources[@]} PDF(s)."
if (( ${#failures[@]} > 0 )); then
  printf 'Failed: %s\n' "${failures[@]}" >&2
  exit 1
fi
