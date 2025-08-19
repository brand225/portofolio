# ⚡ Commandes Rapides - Portfolio Project

## 🚀 Démarrage rapide

### Option 1 : Script automatique (Recommandé)
```bash
# Windows (PowerShell)
.\start_project.ps1

# Windows (Command Prompt)
start_project.bat
```

### Option 2 : Démarrage manuel

**Frontend uniquement :**
```bash
cd frontend
yarn start
```

**Backend uniquement :**
```bash
cd backend
.\venv\Scripts\Activate.ps1
python server.py
```

**Les deux ensemble :**
```bash
# Terminal 1
cd frontend
yarn start

# Terminal 2
cd backend
.\venv\Scripts\Activate.ps1
python server.py
```

## 📦 Installation des dépendances

### Frontend (React)
```bash
cd frontend
yarn install
```

### Backend (Python)
```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 🛠️ Commandes de développement

### Frontend
```bash
# Démarrer le serveur de développement
yarn start

# Construire pour la production
yarn build

# Lancer les tests
yarn test

# Vérifier le code
yarn lint
```

### Backend
```bash
# Activer l'environnement virtuel
.\venv\Scripts\Activate.ps1

# Démarrer le serveur
python server.py

# Lancer les tests
pytest

# Formater le code
black .

# Vérifier la qualité
flake8
```

## 🔧 Configuration

### Créer le fichier .env
```bash
cd backend
# Créer un fichier .env avec les variables d'environnement
# Voir backend/ENV_SETUP.md pour les détails
```

### Variables d'environnement minimales
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=portfolio
SECRET_KEY=votre_clé_secrète_ici
ALLOWED_ORIGINS=http://localhost:3000
```

## 🌐 Accès aux services

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8000
- **Documentation API** : http://localhost:8000/docs

## 🔍 Dépannage rapide

### Erreur "Module not found"
```bash
# Frontend
cd frontend
yarn install

# Backend
cd backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### Port déjà utilisé
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Environnement virtuel non activé
```bash
cd backend
.\venv\Scripts\Activate.ps1
```

## 📝 Commandes utiles

### Nettoyer et réinstaller
```bash
# Frontend
cd frontend
Remove-Item -Recurse -Force node_modules
yarn install

# Backend
cd backend
Remove-Item -Recurse -Force venv
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### Vérifier les versions
```bash
node --version
python --version
yarn --version
```

### Arrêter les serveurs
- Fermer les fenêtres de terminal
- Ou utiliser Ctrl+C dans chaque terminal

## 💡 Conseils rapides

1. **Toujours activer l'environnement virtuel** avant de travailler sur le backend
2. **Garder les deux serveurs** en cours d'exécution pour un développement complet
3. **Utiliser les scripts automatiques** pour un démarrage facile
4. **Vérifier les logs** dans le terminal pour diagnostiquer les erreurs
5. **Consulter la documentation API** sur http://localhost:8000/docs

## 🆘 Support

- **README.md** : Guide complet
- **backend/ENV_SETUP.md** : Configuration des variables d'environnement
- **Logs du terminal** : Messages d'erreur détaillés
