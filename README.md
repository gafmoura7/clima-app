# 🌤️ Clima App

App de previsão do tempo desenvolvido com React, Node.js e TypeScript.

## 🚀 Tecnologias

- **Frontend:** React + TypeScript + Vite
- **Backend:** Node.js + Express + TypeScript
- **API:** OpenWeatherMap
- **Infra:** Docker + Docker Compose

## ✨ Funcionalidades

- Busca de clima por cidade
- Temperatura atual e sensação térmica
- Umidade e velocidade do vento
- Descrição do clima em português

## 📦 Como rodar

### Com Docker (recomendado)

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/clima-app

# Entre na pasta
cd clima-app

# Crie o arquivo .env no backend
cp back/.env.example back/.env
# Adicione sua API key da OpenWeatherMap no .env

# Suba os containers
docker compose up --build
```

Acesse:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Sem Docker

```bash
# Backend
cd back
npm install
npm run dev

# Frontend (outro terminal)
cd front
npm install
npm run dev
```

## 🔑 Variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `back`:

```env
PORT=3001
OPENWEATHER_API_KEY=sua_chave_aqui
```

Obtenha sua chave gratuita em [openweathermap.org](https://openweathermap.org)

## 📸 Preview
