# ... (mantenha o início do arquivo igual)

# IMPORTANTE: Permite que qualquer dispositivo na sua rede acesse o servidor
ALLOWED_HOSTS = ['*']

# No INSTALLED_APPS, verifique se corsheaders está presente
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',  # <--- Verifique este
    'api',
    'django_filters',
    'rest_framework_simplejwt',
]

# No MIDDLEWARE, o CorsMiddleware DEVE ser o primeiro
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware', # <--- DEVE SER O PRIMEIRO
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# Libera o acesso para o seu Front-end (Vite/React)
CORS_ALLOW_ALL_ORIGINS = True 

# ... (mantenha o resto igual)