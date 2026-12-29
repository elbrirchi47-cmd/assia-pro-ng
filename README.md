# ASSIA PRO NG v7

Interface web locale de vision Z-opt, calibration gyroscope, profils, tests, capteurs et section Missions.

## Sécurité

- Aucun secret, clé API ou wallet ne doit être ajouté au dépôt.
- Les permissions caméra et gyroscope sont demandées uniquement par l'utilisateur.
- Les données sensibles doivent rester locales via `localStorage` jusqu'à l'ajout d'un backend authentifié.
- Aucun paiement n'est effectué par cette page.
- Les modules privés doivent être hébergés séparément en HTTPS. `private-module.example.json` décrit uniquement le format public de configuration.

## Aperçu local

```bash
python3 -m http.server 4173
```

Puis ouvrir `http://localhost:4173`.

ASSIA PRO NG — interface optimisée Z-opt, gyroscope 3D et tableau de bord sécurisé
