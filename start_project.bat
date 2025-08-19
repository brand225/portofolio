@echo off
echo ========================================
echo    🚀 Démarrage du Portfolio Project
echo ========================================
echo.

echo 📋 Vérification des prérequis...
echo.

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé ou n'est pas dans le PATH
    echo    Veuillez installer Node.js depuis https://nodejs.org/
    pause
    exit /b 1
)

REM Vérifier si Python est installé
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python n'est pas installé ou n'est pas dans le PATH
    echo    Veuillez installer Python depuis https://python.org/
    pause
    exit /b 1
)

REM Vérifier si Yarn est installé
yarn --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Yarn n'est pas installé
    echo    Installation de Yarn...
    npm install -g yarn
)

echo ✅ Prérequis vérifiés
echo.

echo 🔧 Installation des dépendances...
echo.

REM Installer les dépendances frontend
echo 📦 Installation des dépendances Frontend...
cd frontend
if not exist node_modules (
    yarn install
) else (
    echo ✅ Dépendances frontend déjà installées
)

REM Installer les dépendances backend
echo 📦 Installation des dépendances Backend...
cd ..\backend
if not exist venv (
    echo 🔧 Création de l'environnement virtuel...
    python -m venv venv
)

echo 🔧 Activation de l'environnement virtuel...
call venv\Scripts\activate.bat

if not exist .env (
    echo ⚠️  Fichier .env manquant
    echo    Veuillez créer le fichier .env dans le dossier backend
    echo    Consultez backend/ENV_SETUP.md pour plus d'informations
    echo.
)

pip install -r requirements.txt >nul 2>&1

echo ✅ Dépendances installées
echo.

echo 🚀 Démarrage des serveurs...
echo.

REM Démarrer le backend dans une nouvelle fenêtre
echo 🌐 Démarrage du serveur Backend (port 8000)...
start "Backend Server" cmd /k "cd /d %CD% && venv\Scripts\activate.bat && python server.py"

REM Attendre un peu pour que le backend démarre
timeout /t 3 /nobreak >nul

REM Démarrer le frontend
echo 🎨 Démarrage du serveur Frontend (port 3000)...
cd ..\frontend
start "Frontend Server" cmd /k "cd /d %CD% && yarn start"

echo.
echo ========================================
echo    ✅ Projet démarré avec succès !
echo ========================================
echo.
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:8000
echo 📚 API Docs: http://localhost:8000/docs
echo.
echo 💡 Les serveurs s'ouvriront dans de nouvelles fenêtres
echo    Fermez ces fenêtres pour arrêter les serveurs
echo.
pause
