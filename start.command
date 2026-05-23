#!/bin/bash
cd "$(dirname "$0")"
echo "🧘 Yoga with Lamia — Serveur démarré !"
echo "Ouvre http://localhost:8000 dans ton navigateur"
echo "Appuie sur Ctrl+C pour arrêter"
python3 -m http.server 8000
