
## Protection contre la perte de données

- Copies dans IndexedDB (`cdb_backups`), distinctes des données de travail ; une copie sans aucune classe n'est jamais enregistrée.
- Conservation : 10 plus récentes + dernière de chacun des 30 derniers jours.
- Copie préalable à toute opération destructrice (réinitialisation, restauration, réception de synchro).
- Au démarrage, données absentes ou illisibles + copie disponible : restauration proposée (confirmation obligatoire).
- Rappel d'export fichier après 7 jours.
