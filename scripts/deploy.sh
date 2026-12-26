#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${DEPLOY_TOKEN:-}" ]]; then
  echo "Erreur : DEPLOY_TOKEN est absent." >&2
  exit 1
fi

: "${GITHUB_SHA:?GITHUB_SHA doit être défini}"
echo "Secret accessible (valeur masquée)."
echo "Simulation du déploiement de la version $GITHUB_SHA"
printf 'Commit: %s\n' "$GITHUB_SHA" > version.txt
printf 'Date: %s\n' "$(date -u +'%Y-%m-%dT%H:%M:%SZ')" >> version.txt
cat version.txt
echo "Déploiement simulé avec succès !"
