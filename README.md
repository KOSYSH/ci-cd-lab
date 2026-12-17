# DevOps — Lab 5 · Du code au déploiement

[Énoncé MLIAEdu](https://mliaedu.toubkalit.com/student/courses/16/labs/422)

## Préparer l’API et les tests

`npm ci` installe les dépendances verrouillées, `npm test` exécute les tests Jest et Supertest, et `npm start` démarre Express. La racine renvoie le message JSON et `/health` renvoie `OK`.

![Vérification de la syntaxe et tests de l’API dans le terminal intégré de VS Code](captures/06-terminal.png)

`node --check app.js` valide la syntaxe. `npm test` confirme les deux résultats attendus pour `GET /` et `GET /health`.

## Construire, tester et simuler le déploiement

| Job | Rôle |
| --- | --- |
| `build` | Installe les dépendances avec Node.js 18, vérifie la syntaxe et publie `build-info.txt` sous le nom `build-info`. |
| `test` | Attend `build`, récupère l’artefact, exécute les deux tests et vérifie l’accès à `DEPLOY_TOKEN` lors des pushes. |
| `deploy` | Attend `test` et s’exécute lors d’un push sur `main`. Il simule le déploiement et génère `version.txt` avec le commit et la date UTC. |

La valeur de test `DEPLOY_TOKEN` est stockée dans GitHub Actions. Les jobs vérifient sa présence sans écrire sa valeur dans les journaux. Le workflow complet est dans [ci.yml](.github/workflows/ci.yml).

![Succès initial des jobs build, test et deploy dans GitHub Actions](captures/01-push.png)

Le [run initial](https://github.com/KOSYSH/ci-cd-lab/actions/runs/50127963823) a réussi et contient l’artefact `build-info`. Le job de test télécharge ce fichier et affiche la version utilisée.

## Provoquer et corriger une erreur

![Exécution avec build réussi, test en échec et déploiement ignoré](captures/02-echec.png)

Le [push de démonstration](https://github.com/KOSYSH/ci-cd-lab/actions/runs/50128168906) remplace temporairement `OK` par `KO`. Le build réussit, le test échoue et le déploiement est ignoré.

![Journal Jest montrant Expected OK et Received KO](captures/03-jest-ko.png)

Le [journal du test](https://github.com/KOSYSH/ci-cd-lab/actions/runs/50128168906/job/154568232419#step:7:18) montre l’assertion qui bloque le pipeline.

![Trois jobs réussis après rétablissement de la réponse OK](captures/04-reprise.png)

Après rétablissement de `OK`, le [run corrigé](https://github.com/KOSYSH/ci-cd-lab/actions/runs/50128343766) réussit les deux tests et le déploiement simulé.

## Vérifier le pipeline sur une pull request

![Pull request avec build et test réussis, deploy ignoré](captures/05-pull-request.png)

Le [run de pull request](https://github.com/KOSYSH/ci-cd-lab/actions/runs/50128477721) exécute la CI et ignore volontairement `deploy`. Les deux types d’événements sont ainsi vérifiés.
