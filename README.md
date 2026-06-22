# 🎲 Sorteador de Números

Uma aplicação web simples, intuitiva e responsiva desenvolvida para realizar o sorteio de uma quantidade definida de números dentro de um intervalo numérico estipulado pelo usuário[cite: 1, 2, 3].

---

## 🚀 Funcionalidades

* **Sorteio customizado:** Permite escolher quantos números serão sorteados[cite: 1, 3].
* **Definição de intervalo:** O usuário escolhe o número inicial ("Do número") e o número final ("Até o número") do sorteio[cite: 1, 3].
* **Validações inteligentes:** O sistema valida as entradas para garantir que[cite: 3]:
  * O número inicial não seja maior ou igual ao número final[cite: 3].
  * A quantidade de números solicitada caiba dentro do intervalo definido, evitando travamentos ou loops infinitos[cite: 3].
* **Interface Dinâmica:** O botão "Reiniciar" altera seu estado visual e funcional, ficando ativo apenas após a realização de um sorteio[cite: 1, 2, 3].
* **Responsividade:** Layout adaptável para diferentes tamanhos de tela[cite: 2].

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da página e dos formulários[cite: 1].
* **CSS3:** Estilização personalizada, uso de gradientes, efeitos visuais e responsividade via Media Queries[cite: 2].
* **JavaScript (ES6):** Lógica do sorteio, geração de números aleatórios sem repetição e manipulação do DOM[cite: 3].

---

## ⚙️ Como Executar o Projeto

Como este é um projeto baseado em tecnologias front-end estáticas, você não precisa instalar nenhuma dependência. 

1. Faça o clone deste repositório ou baixe os arquivos.
2. Abra o arquivo `index.html` diretamente em qualquer navegador de sua preferência.

---

## 📁 Estrutura de Arquivos

```text
├── index.html       # Estrutura e elementos da página
├── style.css        # Estilização e responsividade
├── app.js           # Lógica JavaScript do sorteio
└── img/             # Imagens e ativos visuais do projeto
