language: ptbr

# Notas: Parte 1
## Criando o projeto React
### Comandos de inicialização
```shell
# verifica a versão instalada do npm
npm --version

# cria o projeto React
npx create-react-app part1

# inicia o app no localhost:3000
cd part1
npm start
```

### Visão inicial
Como estou aprendendo sobre esse framework e principalmente sobre requisições, achei interessante construir um diagrama para entender como essa página default do React se comporta no quesito browser e server.

```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET http://localhost:3000/
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET http://localhost:3000/static/js/bundle.js
    activate server
    server-->>browser: bundle.js file
    deactivate server

    Note right of browser: Aqui devo verificar o que esse arquivo faz, porque ele aparece antes dos outros

    browser->>server: GET ws://localhost:3000/ws
    activate server
    server-->>browser: *
    deactivate server

    Note right of browser: Não encontrei em primeira análise sobre o que isso faz, pois não retorna nada, mas vi o 'Switching Protocol' que pode ser uma pista

    browser->>server: GET http://localhost:3000/static/media/logo.6ce24c58023cc2f8fd88fe9d219db6c6.svg
    activate server
    server->>browser: logo.svg file
    deactivate server

    browser->>server: GET http://localhost:3000/manifest.json
    activate server
    server-->>browser: manifest.json file
    deactivate server

    Note right of browser: Não entendi direito ainda, mas percebi que é uma requisição GET onde o servidor retorna um componente JSON com informações estruturais HTML e de estilo CSS, só não sei como isso se aplica no navegador

    browser->>server: GET http://localhost:3000/favicon.ico
    activate server
    server-->>browser: favicon.ico file
    deactivate server

    Note right of browser: Navegador faz uma requisição GET ao servidor, o qual retorna o favicon da página que é inserido no local definido pelo manifest.json

    browser->>server: GET http://localhost:3000/logo192.png
    activate server
    server-->>browser: logo.png file
    deactivate server

    Note right of browser: Achei estranho, pois a logo já havia sido enviada pelo servidor no formato SVG, imagino que ela tenha sido reenviada para ficar numa qualidade melhor após as etapas anteriores terem sido realizadas
```

## JavaScript
### Tópicos Iniciais
- O código JavaScript é escrito em arquivos com extensão `.js` que são executados ao emitir o comando ```node nome_do_arquivo.js```;
- JavaScript também pode ser escrito, no formato de comandos, no console, digitando `node` no início da linha;

### Variáveis
Em JavaScript, existem algumas maneiras de se definir variáveis:

```JavaScript
const x = 1
let y = 5

console.log(x, y) // 1 5 são impressos
y += 10
console.log(x, y) // 1 15 são impressos
y = 'algum texto'
console.log(x, y) // 1 algum texto são impressos
x = 4             // causará erro
```

- `const`: não define uma variável, mas uma *constante* no qual o valor não pode ser alterado;
- `let`: define uma variável padrão, cujo valor pode ser alterado.

> Observa-se que o tipo da variável ou constante não precisa ser definido manualmente, podendo variar no caso do let e reconhecido automaticamente no caso de ambos.