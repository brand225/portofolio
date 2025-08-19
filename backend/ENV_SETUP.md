# 🔧 Configuration des Variables d'Environnement

## 📝 Création du fichier .env

Créez un fichier `.env` dans le dossier `backend` avec les variables suivantes :

```env
# Configuration de la base de données MongoDB
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=portfolio

# Configuration JWT (JSON Web Tokens)
SECRET_KEY=votre_clé_secrète_très_longue_et_complexe_ici
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Configuration email (optionnel - pour l'envoi de messages de contact)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASSWORD=votre_mot_de_passe_d_application

# Configuration CORS (Cross-Origin Resource Sharing)
ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

# Configuration du serveur
HOST=0.0.0.0
PORT=8000
DEBUG=True

# Configuration de sécurité
BCRYPT_ROUNDS=12
```

## 🔑 Signification des variables

### Base de données
- `MONGODB_URL` : URL de connexion à MongoDB
- `DATABASE_NAME` : Nom de la base de données à utiliser

### Authentification
- `SECRET_KEY` : Clé secrète pour signer les tokens JWT
- `ALGORITHM` : Algorithme de chiffrement pour JWT
- `ACCESS_TOKEN_EXPIRE_MINUTES` : Durée de validité des tokens

### Email
- `SMTP_SERVER` : Serveur SMTP pour l'envoi d'emails
- `SMTP_PORT` : Port du serveur SMTP
- `EMAIL_USER` : Adresse email d'envoi
- `EMAIL_PASSWORD` : Mot de passe de l'email

### Sécurité
- `ALLOWED_ORIGINS` : Domaines autorisés pour les requêtes CORS
- `BCRYPT_ROUNDS` : Nombre de rounds pour le hachage des mots de passe

## ⚠️ Notes importantes

1. **Ne jamais commiter le fichier .env** dans Git
2. **Générer une clé secrète forte** pour SECRET_KEY
3. **Utiliser un mot de passe d'application** pour Gmail
4. **Adapter les origines CORS** selon votre environnement

## 🔐 Génération d'une clé secrète

```python
import secrets
print(secrets.token_urlsafe(32))
```

## 📧 Configuration Gmail

Pour utiliser Gmail comme serveur SMTP :
1. Activer l'authentification à 2 facteurs
2. Générer un mot de passe d'application
3. Utiliser ce mot de passe dans EMAIL_PASSWORD
