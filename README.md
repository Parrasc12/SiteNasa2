# NASA Birth Date - Cosmic Voyager 🌌

Descubra qual imagem ou vídeo a NASA capturou no dia em que você nasceu! Este projeto utiliza a API **APOD (Astronomy Picture of the Day)** da NASA para buscar dados astronômicos baseados em uma data específica.

## 🚀 Como Iniciar o Projeto

Siga os passos abaixo para configurar e rodar a aplicação em sua máquina local.

### 1. Preparar o Backend (Python)

Navegue até a pasta do backend e configure o ambiente:

```powershell
# Entre na pasta backend
cd backend

# Ative o ambiente virtual (venv)
.\venv\Scripts\Activate.ps1

# Se as bibliotecas ainda não estiverem instaladas, execute:
pip install flask flask-cors python-dotenv requests
```

### 2. Configurar a Chave da API

Certifique-se de que existe um arquivo `.env` dentro da pasta `backend` com a sua chave da NASA:

```env
NASA_API_KEY=SUA_CHAVE_AQUI
```

### 3. Iniciar o Servidor Backend

Com o ambiente virtual ativado, inicie o servidor Flask:

```powershell
python app.py
```
*O servidor rodará em `http://127.0.0.1:5001`.*

### 4. Iniciar o Frontend

O frontend é uma aplicação web estática simples.

- Basta abrir o arquivo `index.html` (localizado na raiz do projeto) em qualquer navegador (Chrome, Edge, Firefox, etc.).
- Certifique-se de que o backend está rodando primeiro para que a busca funcione.

---

## 🛠️ Tecnologias Utilizadas

- **Backend**: Python, Flask, Flask-CORS, Requests.
- **Frontend**: HTML5, CSS3 (Glassmorphism), JavaScript (Vanilla ES6).
- **API**: NASA Planetary APOD API.

## 📝 Notas
- A API da NASA APOD começou em **16 de Junho de 1995**. Datas anteriores a essa não retornarão resultados.
- O backend foi configurado na porta **5001** para evitar conflitos comuns com serviços do Windows na porta 5000.
