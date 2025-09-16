# Sistema de Autenticação Next.js - Versão Aprimorada

## O que foi feito
- Validação de credenciais com mensagem de erro (usuário: `admin`, senha: `admin123`).
- Implementado 'Lembrar-me' (persistência por 7 dias via cookie + localStorage).
- Componentes reutilizáveis: `Header`, `Footer`, `Loading`.
- Sistema de temas (claro/escuro) com `ThemeContext` e Tailwind CSS (classe `dark` no document).
- Gerenciamento de estado de autenticação via `AuthContext` (Context API).
- Hook `useAuthCheck` para proteger rotas e redirecionar para `/login` se não autenticado.
- Página principal com 3 seções de conteúdo.
- Instruções de execução e credenciais de teste.

## Como executar
1. Instale dependências:
```bash
npm install
# se usar cookies/ js-cookie, instale também:
npm install js-cookie
```
2. Rode o projeto:
```bash
npm run dev
```
3. Acesse: http://localhost:3000

## Credenciais de Teste
- Usuário: `admin`
- Senha: `admin123`

## Decisões técnicas
- Context API para autenticação e tema para manter a simplicidade do projeto.
- Persistência com `js-cookie` e `localStorage` (para 'remember me').
- Validação simples no front-end (ideal seria no back-end).

## Observações
- Ajuste caminhos e estilos conforme sua base original. Caso já exista código similar em seu projeto, substitua com cuidado.
"# Aprimoramento-do-Sistema-de-Autentica-o" 
