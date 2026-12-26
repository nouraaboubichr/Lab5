#!/usr/bin/env bash
set -euo pipefail
printf 'Build ID: %s\n' "${GITHUB_RUN_ID:-local}" > build-info.txt
printf 'Node Version: %s\n' "$(node -v)" >> build-info.txt
cat build-info.txt
