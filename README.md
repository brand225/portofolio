# 🚀 Guide Complet - Portfolio Project

## 📋 Table des matières
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Démarrage](#démarrage)
- [Structure du projet](#structure-du-projet)
- [Commandes utiles](#commandes-utiles)
- [Dépannage](#dépannage)

## 🔧 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 18 ou supérieure)
- **Python** (version 3.8 ou supérieure)
- **Yarn** (gestionnaire de paquets)
- **Git** (pour cloner le projet)

### Vérification des prérequis :
```bash
node --version
python --version
yarn --version
git --version
```

## 📥 Installation

### 1. Cloner le projet
```bash
git clone <URL_DU_REPO>
cd portofolio
```

### 2. Installation du Frontend (React)
```bash
cd frontend
yarn install
```

**Signification :**
- `cd frontend` : Se déplacer dans le dossier frontend
- `yarn install` : Installer toutes les dépendances JavaScript/React listées dans `package.json`

### 3. Installation du Backend (Python)
```bash
cd ../backend
python -m venv venv
```

**Signification :**
- `cd ../backend` : Remonter d'un niveau et aller dans le dossier backend
- `python -m venv venv` : Créer un environnement virtuel Python nommé "venv"

### 4. Activation de l'environnement virtuel

**Windows (PowerShell) :**
```bash
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt) :**
```bash
.\venv\Scripts\activate.bat
```

**Linux/Mac :**
```bash
source venv/bin/activate
```

**Signification :**
- L'environnement virtuel isole les dépendances Python du projet
- `(venv)` apparaît dans le terminal quand il est activé

### 5. Installation des dépendances Python
```bash
pip install -r requirements.txt
```

**Signification :**
- `pip install -r requirements.txt` : Installer toutes les dépendances Python listées dans le fichier requirements.txt

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env` dans le dossier `backend` :

```env
# Configuration de la base de données
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=portfolio

# Configuration JWT
SECRET_KEY=votre_clé_secrète_ici
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Configuration email (optionnel)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASSWORD=votre_mot_de_passe_app
```

## 🚀 Démarrage

### Option 1 : Démarrage du Frontend uniquement
```bash
cd frontend
yarn start
```

**Signification :**
- `yarn start` : Démarrer le serveur de développement React
- L'application sera accessible sur `http://localhost:3000`

### Option 2 : Démarrage du Backend uniquement
```bash
cd backend
# Activer l'environnement virtuel si pas déjà fait
.\venv\Scripts\Activate.ps1
python server.py
```

**Signification :**
- `python server.py` : Démarrer le serveur FastAPI
- L'API sera accessible sur `http://localhost:8000`

### Option 3 : Démarrage des deux (recommandé)

**Terminal 1 (Frontend) :**
```bash
cd frontend
yarn start
```

**Terminal 2 (Backend) :**
```bash
cd backend
.\venv\Scripts\Activate.ps1
python server.py
```

## 📁 Structure du projet

```
portofolio/
├── frontend/                 # Application React
│   ├── public/              # Fichiers publics
│   ├── src/                 # Code source React
│   │   ├── components/      # Composants réutilisables
│   │   ├── pages/          # Pages de l'application
│   │   ├── hooks/          # Hooks personnalisés
│   │   └── styles/         # Fichiers CSS
│   ├── package.json        # Dépendances Node.js
│   └── tailwind.config.js  # Configuration Tailwind
├── backend/                 # API FastAPI
│   ├── venv/               # Environnement virtuel Python
│   ├── requirements.txt    # Dépendances Python
│   └── server.py          # Point d'entrée de l'API
└── tests/                  # Tests automatisés
```

## 🛠️ Commandes utiles

### Frontend (React)

```bash
# Démarrer le serveur de développement
yarn start

# Construire pour la production
yarn build

# Lancer les tests
yarn test

# Vérifier le code avec ESLint
yarn lint
```

**Signification :**
- `yarn start` : Mode développement avec rechargement automatique
- `yarn build` : Créer une version optimisée pour la production
- `yarn test` : Exécuter les tests unitaires
- `yarn lint` : Vérifier la qualité du code

### Backend (Python)

```bash
# Activer l'environnement virtuel
.\venv\Scripts\Activate.ps1

# Démarrer le serveur
python server.py

# Lancer les tests
pytest

# Formater le code
black .

# Vérifier la qualité du code
flake8
```

**Signification :**
- `python server.py` : Démarrer le serveur FastAPI
- `pytest` : Exécuter les tests Python
- `black .` : Formater automatiquement le code Python
- `flake8` : Vérifier la qualité et le style du code

## 🔍 Dépannage

### Problèmes courants

#### 1. Erreur "Module not found"
```bash
# Frontend
cd frontend
yarn install

# Backend
cd backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

#### 2. Port déjà utilisé
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

#### 3. Environnement virtuel non activé
```bash
# Vérifier si (venv) apparaît dans le terminal
# Si non, activer :
.\venv\Scripts\Activate.ps1
```

#### 4. Erreur de dépendances
```bash
# Nettoyer et réinstaller
cd frontend
Remove-Item -Recurse -Force node_modules
yarn install

cd ../backend
Remove-Item -Recurse -Force venv
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 🌐 Accès à l'application

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8000
- **Documentation API** : http://localhost:8000/docs

## 📝 Notes importantes

1. **Toujours activer l'environnement virtuel** avant de travailler sur le backend
2. **Garder les deux serveurs** (frontend et backend) en cours d'exécution pour un développement complet
3. **Vérifier les variables d'environnement** si l'application ne fonctionne pas
4. **Consulter les logs** dans le terminal pour diagnostiquer les erreurs

## 🆘 Support

Si vous rencontrez des problèmes :
1. Vérifiez que tous les prérequis sont installés
2. Suivez les étapes d'installation dans l'ordre
3. Consultez la section dépannage
4. Vérifiez les logs d'erreur dans le terminal

---

**🎉 Félicitations ! Votre projet portfolio est maintenant prêt à être utilisé !**
