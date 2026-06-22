# 🎯 Sorteador de Números

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=%23323330)
![Alura Challenge](https://img.shields.io/badge/Alura-Challenge-%23167BF7?style=for-the-badge)

Aqui você encontra a documentação completa do projeto **Sorteador de Números**, uma aplicação web desenvolvida para realizar sorteios personalizados de forma rápida, segura e visualmente atraente.

---

## 📖 Descrição do Projeto

O **Sorteador de Números** é uma aplicação utilitária interativa desenvolvida como um desafio (Challenge) proposto pela **Alura**. A ferramenta permite ao usuário gerar uma quantidade específica de números aleatórios dentro de um intervalo definido (mínimo e máximo). A aplicação foi projetada com foco em integridade de dados e excelente experiência de uso, sendo ideal para sorteios, dinâmicas de grupo, jogos ou tomadas de decisão.

O principal diferencial do projeto é o tratamento rigoroso das regras de negócio diretamente no ecossistema do cliente (Front-End), impedindo loops infinitos no navegador e garantindo que o usuário receba feedbacks claros sobre os dados inseridos.

---

## ✨ Funcionalidades Principais & Regras de Negócio

A aplicação conta com uma lógica sólida baseada nas seguintes diretrizes:

* **Sorteio Customizado:** Permite definir a quantidade de números desejados e o intervalo exato (valores de/até).
* **Garantia de Não-Repetição:** O algoritmo valida internamente se um número já foi sorteado no mesmo conjunto. Caso sim, busca um novo número até preencher a lista com valores estritamente exclusivos.
* **Ordenação Automática:** Os números sorteados são exibidos na tela organizados em ordem crescente, facilitando a leitura do resultado.
* **Validação de Consistência de Intervalo:** Sistema de segurança que impede que o número inicial (`De`) seja maior ou igual ao número final (`Até`).
* **Validação de Viabilidade Matemática:** O código impede o sorteio se a quantidade de números solicitada for maior do que o espaço amostral disponível no intervalo informado (evitando travamentos por loops infinitos).
* **Gerenciamento Dinâmico de Estado:** O botão "Reiniciar" altera seu estado visual e sua propriedade física (`disabled`), alternando de forma reativa conforme a aplicação possui ou não dados prontos para limpeza.

---

## 🎨 Interface e Experiência Visual (UI/UX)

A interface foi projetada seguindo tendências modernas de design escuro (*Dark Mode*) com elementos futuristas/cyberpunk:

* **Identidade Visual Marcante:** Paleta de cores baseada em tons profundos de azul, combinada com degradês (`linear-gradient`) no plano de fundo.
* **Animações Fluídas (`neonPulse`):** Os números sorteados não aparecem estaticamente; eles surgem na tela através de uma animação de pulso e escala acompanhada por um efeito brilhante (*glow*) na cor neon `#00ffcc`.
* **Micro-interações:** Botões e campos de entrada possuem transições suaves de cor, sombra e elevação (`transform: translateY(-2px)`) ao passar o mouse (*hover*) e ao receber o foco do teclado.
* **Responsividade Sólida:** Através de *Media Queries*, o layout se adapta elegantemente a telas menores (reajustando o tamanho das fontes e ocultando elementos puramente ilustrativos a partir de 1250px) para garantir usabilidade em diferentes dispositivos.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica e acessível do formulário e dos botões de controle.
* **CSS3 Moderno:** Uso de Flexbox para alinhamento, variáveis de transição, pseudo-elementos e animações baseadas em `@keyframes`.
* **JavaScript (ES6+):** Manipulação dinâmica do DOM, tratamento de arrays (`map`, `includes`, `sort`), estruturas de repetição controladas e funções de callback.
* **Google Fonts:** Tipografia selecionada através das fontes *Chakra Petch* (para elementos numéricos e títulos) e *Inter* (para textos informativos).

---

## 🎓 O Desafio da Alura

Este projeto faz parte do ecossistema de desafios práticos da **Alura**, desenvolvido com o objetivo de consolidar conceitos avançados de manipulação do DOM e lógica com arrays em JavaScript puro. 

A proposta central do desafio foi ir além do sorteio básico, exigindo que o desenvolvedor criasse travas de segurança (como impedir que o campo `De` seja maior que `Até`) e gerenciasse os estados do ecossistema front-end de forma inteligente para entregar uma experiência fluida e sem bugs.

---

## 🚀 Como Executar o Projeto

Para testar a aplicação localmente no seu computador, siga os passos abaixo:

1. **Clone o repositório:**
```bash
git clone https://github.com/Gold200707/SorteadorDeNumeros.git

```


2. **Navegue até o diretório do projeto:**
```bash
cd SorteadorDeNumeros

```


3. **Abra a aplicação:**
* Basta dar um duplo clique no arquivo `index.html` para abri-lo diretamente no seu navegador de preferência, ou;
* Utilize a extensão **Live Server** do VS Code para rodar um servidor de desenvolvimento local.



---

## 📁 Estrutura de Arquivos

A organização do código segue o padrão minimalista para aplicações Front-End puras:

```text
sorteador-numeros/
│
├── img/
│   ├── ia.png          # Imagem decorativa da interface (Não utilizada mais)
│   ├── wojak-pointing.png          # Imagem decorativa da interface
│   ├── monkey-pondering.png          # Imagem decorativa da interface
│   ├── code.png        # Textura de fundo do body
│   └── Ruido.png       # Textura de ruído visual do container
│
├── app.js              # Toda a lógica de sorteio, validações e controle do DOM
├── index.html          # Estrutura e marcação da página web
├── style.css           # Estilizações, responsividade e animações neon
└── README.md           # Documentação do projeto

```
