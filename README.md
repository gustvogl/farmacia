# MedHora Família — MVP Aluno 11

## Situação-Problema
Pessoas em tratamento contínuo confundem horários de medicamentos e precisam de lembretes nativos com histórico de doses tomadas.

## Escopo do MVP
- Autenticação com Supabase Auth (login/cadastro)
- CRUD de medicamentos no PostgreSQL (Supabase)
- Agenda de doses do dia
- Notificações locais nativas com @capacitor/local-notifications

## Tecnologias
- React + Vite
- Tailwind CSS
- Capacitor
- Supabase (@supabase/supabase-js)
- @capacitor/local-notifications

## Telas principais
1. Login / Cadastro
2. Agenda de Doses do Dia
3. Novo Remédio + Alarme Nativo

## Setup

### 1. Instalar dependências
npm install

### 2. Configurar o Supabase
- Crie um projeto em https://supabase.com
- Rode o SQL de supabase/schema.sql no SQL Editor
- Copie .env.local.example para .env.local e preencha com URL e anon key

### 3. Rodar
npm run dev

### 4. Android (Capacitor)
npm run build
npx cap add android
npx cap sync
npx cap open android

## Checklist Aula 17
- [x] Protótipo das telas principais desenhado
- [x] Projeto React + Vite + Tailwind + Capacitor inicializado
- [x] Repositório mvp-aluno11-medhora público e sincronizado
