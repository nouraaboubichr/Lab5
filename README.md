# Maîtriser le CI/CD avec GitHub Actions : du code au déploiement

API REST Express minimale, tests Jest/Supertest et pipeline GitHub Actions avec trois jobs dépendants, artefacts, secret et déploiement simulé.

## 1. Installation

Prérequis : Node.js 18 ou supérieur, npm, Git, Bash et compte GitHub.

```bash
npm install
npm run build
npm test
npm start
```

Tester l'API dans un navigateur ou avec curl :

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
```

Résultats attendus : `{"message":"Hello from CI/CD Lab!"}` et `OK`.

Les deux tests d'intégration utilisent Jest et Supertest. Le fichier handlers.js contient les vrais gestionnaires de routes, séparés pour pouvoir les vérifier sans installer Express :

```bash
npm run test:offline
```

Cette vérification de secours teste les handlers avec un double de réponse ; elle ne remplace pas les tests HTTP de Jest/Supertest. Le registre npm était inaccessible dans l'environnement de préparation : les tests d'intégration n'ont pas pu y être exécutés, et le fichier package-lock.json sera généré par npm install sur votre machine. Une fois généré, ajoutez-le à Git. Le workflow utilise npm ci si le lockfile existe, sinon npm install. L'option cache npm n'est pas activée avant la présence du lockfile.

## 2. Structure

```text
ci-cd-lab/
├── .github/workflows/ci.yml
├── .gitignore
├── app.js
├── handlers.js
├── jest.config.cjs
├── package.json
├── scripts/
│   ├── build-info.sh
│   ├── deploy.sh
│   └── handlers.test.cjs
├── tests/app.test.js
└── README.md
```

## 3. Pipeline

- **build** : checkout, installation des dépendances, contrôle de syntaxe, création et upload de build-info.txt.
- **test** : needs build, téléchargement de l'artefact, installation des dépendances, tests Jest et vérification du secret sur un push sur main.
- **deploy** : needs test, uniquement lors d'un push sur main. Vérifie la présence du secret, génère version.txt et l'upload comme artefact. Aucun serveur externe n'est modifié.

Les Pull Requests vers main déclenchent build et test, sans déploiement ni utilisation d'un secret. Si build ou test échoue, deploy est ignoré (skipped).

Le workflow garde les versions Node.js 18 et actions @v4 du sujet de TP ; pour un projet de production, utiliser des versions maintenues.

## 4. Créer le dépôt GitHub et le secret

Créer un dépôt vide ci-cd-lab sur GitHub (sans README généré automatiquement). Dans Settings > Secrets and variables > Actions, créer le secret DEPLOY_TOKEN avec une valeur fictive pour ce TP. Ne jamais committer la valeur du secret.

Dans le dossier extrait, après npm install :

```bash
git init -b main
git add .
git commit -m "feat: API Express et pipeline CI/CD"
git remote add origin https://github.com/VOTRE-USERNAME/ci-cd-lab.git
git push -u origin main
```

Adapter VOTRE-USERNAME. Sur GitHub, ouvrir Actions > CI/CD Pipeline. Examiner build, test et deploy, puis télécharger les artefacts build-info et version.

## 5. Simuler un échec et le corriger

Dans handlers.js (gestionnaire de la route /health), remplacer temporairement `res.status(200).send('OK')` par `res.status(200).send('KO')`.

```bash
npm test
git add handlers.js
git commit -m "test: introduire une erreur health"
git push origin main
```

Résultat attendu : Jest détecte KO au lieu de OK ; deploy est skipped. Restaurer OK puis :

```bash
npm test
git add handlers.js
git commit -m "fix: corriger la route health"
git push origin main
```

Les trois jobs doivent réussir si les dépendances sont installées et le secret correctement défini.

## 6. Vérifier les scripts localement

```bash
npm run build
npm run test:offline
bash scripts/build-info.sh
DEPLOY_TOKEN=jeton-fictif GITHUB_SHA="$(git rev-parse HEAD)" bash scripts/deploy.sh
```

Le dernier exemple est une simulation locale et nécessite un commit Git. Le script ne révèle jamais le token. Le déploiement est simulé même dans GitHub Actions : version.txt sert de preuve de l'étape CD.

## 7. Exercice sur les déclencheurs

Pour autoriser les PR à destination de toutes les branches, supprimer le filtre branches sous pull_request. Garder push limité à main et la condition du job deploy.
