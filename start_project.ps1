# 🚀 Script de démarrage du Portfolio Project
# PowerShell version

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   🚀 Démarrage du Portfolio Project" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérification des prérequis
Write-Host "📋 Vérification des prérequis..." -ForegroundColor Yellow
Write-Host ""

# Vérifier Node.js
try {
    $nodeVersion = node --version 2>$null
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js n'est pas installé" -ForegroundColor Red
    Write-Host "   Veuillez installer Node.js depuis https://nodejs.org/" -ForegroundColor Red
    Read-Host "Appuyez sur Entrée pour quitter"
    exit 1
}

# Vérifier Python
try {
    $pythonVersion = python --version 2>$null
    Write-Host "✅ Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python n'est pas installé" -ForegroundColor Red
    Write-Host "   Veuillez installer Python depuis https://python.org/" -ForegroundColor Red
    Read-Host "Appuyez sur Entrée pour quitter"
    exit 1
}

# Vérifier Yarn
try {
    $yarnVersion = yarn --version 2>$null
    Write-Host "✅ Yarn: $yarnVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Yarn n'est pas installé, installation..." -ForegroundColor Yellow
    npm install -g yarn
}

Write-Host ""
Write-Host "🔧 Installation des dépendances..." -ForegroundColor Yellow
Write-Host ""

# Installation frontend
Write-Host "📦 Installation des dépendances Frontend..." -ForegroundColor Blue
Set-Location "frontend"
if (-not (Test-Path "node_modules")) {
    yarn install
} else {
    Write-Host "✅ Dépendances frontend déjà installées" -ForegroundColor Green
}

# Installation backend
Write-Host "📦 Installation des dépendances Backend..." -ForegroundColor Blue
Set-Location "../backend"

if (-not (Test-Path "venv")) {
    Write-Host "🔧 Création de l'environnement virtuel..." -ForegroundColor Yellow
    python -m venv venv
}

Write-Host "🔧 Activation de l'environnement virtuel..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"

# Vérifier le fichier .env
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  Fichier .env manquant" -ForegroundColor Yellow
    Write-Host "   Veuillez créer le fichier .env dans le dossier backend" -ForegroundColor Yellow
    Write-Host "   Consultez backend/ENV_SETUP.md pour plus d'informations" -ForegroundColor Yellow
    Write-Host ""
}

# Installer les dépendances Python
pip install -r requirements.txt | Out-Null

Write-Host "✅ Dépendances installées" -ForegroundColor Green
Write-Host ""

Write-Host "🚀 Démarrage des serveurs..." -ForegroundColor Yellow
Write-Host ""

# Démarrer le backend
Write-Host "🌐 Démarrage du serveur Backend (port 8000)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; .\venv\Scripts\Activate.ps1; python server.py" -WindowStyle Normal

# Attendre un peu
Start-Sleep -Seconds 3

# Démarrer le frontend
Write-Host "🎨 Démarrage du serveur Frontend (port 3000)..." -ForegroundColor Blue
Set-Location "../frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; yarn start" -WindowStyle Normal

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   ✅ Projet démarré avec succès !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "🔧 Backend:  http://localhost:8000" -ForegroundColor White
Write-Host "📚 API Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "💡 Les serveurs s'ouvriront dans de nouvelles fenêtres" -ForegroundColor Yellow
Write-Host "   Fermez ces fenêtres pour arrêter les serveurs" -ForegroundColor Yellow
Write-Host ""

Read-Host "Appuyez sur Entrée pour fermer cette fenêtre"
