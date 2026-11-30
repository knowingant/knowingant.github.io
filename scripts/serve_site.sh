#!/bin/zsh

set -euo pipefail

repo_root=$(cd "$(dirname "$0")/.." && pwd)

cd "$repo_root"
RUBYOPT='-r./scripts/ruby4_compat.rb' bundle exec jekyll serve "$@"
