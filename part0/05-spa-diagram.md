language: ptbr

# 0.5: Diagrama de SPA
## Enunciado
Crie um diagrama que retrate o contexto em que o usuário utilize a versão de aplicação de página única das notas em https://studies.cs.helsinki.fi/exampleapp/spa.

## Resolução
```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/spa
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/spa.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server

    Note right of browser: O navegador começa a executar o código JavaScript que busca o JSON no servidor

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{"content": "HTML is easy", "date": "2026-1-1"}, ...]
    deactivate server

    Note right of browser: O navegador executa a funcao callback que renderiza as notas

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    server-->>browser: {"message":"note created"}
    deactivate server

    Note right of browser: O navegador envia a requisição POST com o conteúdo para o servidor, o qual inclui o conteúdo no JSON e confirma a ação
```