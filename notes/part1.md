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

---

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

### Arrays
Um array e alguns exemplos de uso:

```JavaScript
const t = [1, -1, 3]

t.push(5)

console.log(t.length)    // 4 é impresso
console.log(t[1])        // -1 é impresso

t.forEach(value => {
    console.log(value)   // os números 1, -1,  3 e 5 são impressos
})
```

> Apesar do array ter sido definido numa const, seu conteúdo pode ser modificado. Nesse caso, o objeto é sempre o mesmo (array), mas seu conteúdo pode ser diferente ao longo de tratativas.

Há muitas métodos úteis definidos para arrays:
- `forEach`: permite iterar através dos itens do array aplicando diferentes tratativas, semelhante ao `for` da linguagem `python`;
- `concat`: permite criar um array a partir de um antigo e adicionar novos itens;
```JavaScript
const t = [1, -1, 3]

const t2 = t.concat(5)

console.log(t)  // [1, -1, 3] é impresso
console.log(t2) // [1, -1, 3, 5] é impresso
```
- `.map`: permite transformar o conteúdo de um array em algo completamente diferente;
```JavaScript
const t = [1, 2, 3]

const m1 = t.map(valor => valor * 2)
console.log(m1)   // [2, 4, 6] é impresso

const m2 = t.map(valor => '<li>' + valor + '</li>')
console.log(m2)  
// [ '<li>1</li>', '<li>2</li>', '<li>3</li>' ] é impresso
```
- `destructuring assignment`: permite decompor grupos e itens de arrays.
```JavaScript
const t = [1, 2, 3, 4, 5]

const [primeiro, segundo, ...resto] = t

console.log(primeiro, segundo)  // 1 2 é impresso
console.log(resto)          // [3, 4, 5] é impresso
```

### Objetos
Objetos são entidades que carregam propriedades e, em tempo de execução, completamente modificáveis. Um método muito comum é utilizando `objetos literais` *(object literals)*, onde as propriedades são listadas dentro de chaves:

```JavaScript
const objeto1 = {
  nome: 'Arto Hellas',
  idade: 35,
  educacao: 'PhD',
}

const objeto2 = {
  nome: 'Desenvolvimento de aplicações web Full Stack',
  nivel: 'Estudos intermediários',
  tamanho: 5,
}

const objeto3 = {
  nome: {
    primeiro: 'Dan',
    ultimo: 'Abramov',
  },
  notas: [2, 3, 5, 3],
  departamento: 'Universidade Stanford',
}
```

> Os valores das propriedades podem ser de qualquer tipo: inteiros, strings, arrays, outros objetos, etc.

As propriedades são referenciadas utiizando ```nome_objeto.nome_propriedade```.

```JavaScript
console.log(objeto1.nome)         // Arto Hellas é impresso
const nomePropriedade = 'idade' 
console.log(objeto1[nomePropriedade])    // 35 é impresso
```

Pode-se, também, adicionar novas propriedades em um objeto usando notação ```nome_objeto.nova_propriedade = 'valor'``` ou ```nome_objeto['nova_propriedade'] = 'valor'```. Quando o nome da propriedade é complexo (separado por espaço, por exemplo), utiliza-se a notação em colchetes, uma vez que o nome da propriedade é passado entre aspas simples, na notação com ponto isso não é possível.

Objetos também podem ser definidos usando funções construtoras semelhante a outras linguagens de programação, como em `python` *(__init__)*. A partir da versão `ES6` foi adicionada a sintaxe para *classes* o que em alguns casos ajuda a estruturar classes orientadas a objetos.

### Funções
Existem diferentes mandeiras de declarar funções, tais como `arrow functions`, `function declaration` e `function expression`.

**Arrow Functions**
Nas funções de seta, declaramos a função dentro de um `const` que recebe seu nome e, como valor, os ```(parâmetros) => {expressões}```:

```JavaScript
const soma = (p1, p2) => {
  console.log(p1)
  console.log(p2)
  return p1 + p2
}

const resultado = soma(1, 5)
console.log(resultado)          // imprime 6
```

Há também formas mais específicas de declarar funções, talvez mais simplificadas para trabalhar em alguns casos:

```JavaScript
// se houver apenas um parâmetro, descarta a necessidade de usar parênteses
const quadrado = p => {
  console.log(p)
  return p * p
}

// se possuir apenas uma expressão, descarta a necessidade de usar chaves
const quadrado = p => p * p
```

> O formato sem chaves é útil para manipular arrays usando o método `.map`.


**Keyword: Function**
Pode-se declarar funções, também, utilizando a palavra-chave `function`:

```JavaScript
// declaração de função
function produto(a, b) {
  return a * b
}

const resultado = produto(2, 6)     // resultado agora é 12

// expressão de função
const media = function(a, b) { // *média
  return (a + b) / 2
}

const resultado = media(2, 5)
// resultado agora é 3.5
```

### Classes
Não há um mecanismo nativo de classes em JavaScript, porém, é possível simular classes orientadas a objetos:

```JavaScript
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome
    this.idade = idade
  }
  cumprimentar() {
    console.log('olá, meu nome é ' + this.nome)
  }
}

const adam = new Pessoa('Adam Ondra', 29)
adam.cumprimentar()

const janja = new Pessoa('Janja Garnbret', 23)
janja.cumprimentar()
```

> O *this* é uma palavra-chave que se refere ao contexto de execução, podendo ser local (dentro da função) ou global.

### Gerenciamento de eventos
Gerenciadores de eventos são ações chamadas quando eventos específicos ocorrem várias vezes. A interação de um usuário com os diferentes elementos de uma página web pode causar uma coleção de vários tipos de eventos a serem acionados. Os gerenciadores de eventos são básicamente funções ou referências de funções definidos dentro de um componente, por exemplo, um ```<button />```. A seguir, um exemplo da utilização de um gerenciador de eventos para detectar cliques em um botão:

```JavaScript
const App = () => {
  const [ contador, setContador ] = useState(0)
  

  const handleClique = () => {
    console.log('clicado')
  }

  return (
    <div>
      <div>{contador}</div>

      <button onClick={handleClique}>
        mais+
      </button>
    </div>
  )
}
```

> O `useState(0)` trata-se de uma funcionalidade para lidar com componentes *stateful*, por exemplo, uma variável que não deve ser reiniciada ao carregar a página.

