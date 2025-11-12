## Aerocode — Frontend

# Como fazer a aplicação frontend rodar #

Instruções para executar o protótipo frontend do Aerocode.

Requisitos
- Node.js (v16+ recomendado)
- npm (vem com o Node)

Antes de tudo crie uma pasta vazia em sua Área de Trabalho e clone esse repositório:

https://github.com/EduardoKuwahara/AV2.git

1) Abra o PowerShell na pasta do projeto e entre na pasta do frontend:

```powershell
cd src

```

2) Instale as dependências:

```powershell
npm install
```

3) Inicie o servidor de desenvolvimento (hot-reload):

```powershell
npm start
```

4) Abra o navegador em:

```text
http://localhost:3000
```

Informações rápidas
- A aplicação é uma SPA React que roda completamente com dados mockados no `localStorage`.
- Usuários mock (todas as senhas: `123`):
  - admin / 123 (ADMINISTRADOR)
  - Rafazelda / 123 (ADMINISTRADOR)
  - engenheiro / 123 (ENGENHEIRO)
  - operador / 123 (OPERADOR)



