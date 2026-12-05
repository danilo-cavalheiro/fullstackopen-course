Language: ptbr

# 0.4: Novo diagrama das notas
## Enunciado
Na seção Carregando uma página contendo JavaScript — revisão, a cadeia de eventos causada pela abertura da página https://studies.cs.helsinki.fi/exampleapp/notes é retratada como um diagrama de sequência.

O diagrama foi feito como um arquivo GitHub Markdown usando a sintaxe Mermaid, como o exemplo a seguir:
```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server

    Note right of browser: O navegador começa a executar o código JavaScript que busca o JSON do servidor

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ "content": "HTML é fácil", "date": "2023-1-1" }, ... ]
    deactivate server

    Note right of browser: O navegador executa a função callback (função de retorno de chamada) que renderiza as notas
```

Crie um diagrama semelhante que retrate a situação em que o usuário cria uma nova nota na página https://studies.cs.helsinki.fi/exampleapp/notes escrevendo algo no campo de texto e clicando no botão submit.

Se necessário, mostre operações no navegador ou no servidor como comentários no diagrama.

O diagrama não precisa ser um diagrama de sequência. Qualquer maneira sensata de representar os eventos já estará de bom tamanho.

Todas as informações necessárias para fazer este e os próximos dois exercícios podem ser encontradas no texto desta parte. A ideia desses exercícios é fazer você reler o texto e pensar no que está acontecendo. Não é necessário ler o código da aplicação, mas não deixa de ser algo possível.

Você pode fazer os diagramas com qualquer programa, mas talvez a maneira mais fácil e melhor de se fazer diagramas seja utilizando a sintaxe Mermaid, agora implementada em páginas Markdown do GitHub!

## Resolução
```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note
    activate server

    Note right of browser: O navegador envia uma requisicao POST com o conteudo fornecido para o servidor

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server
    
    Note right of browser: O navegador executa a funcao callback que renderiza as notas, inclusive a nova
```