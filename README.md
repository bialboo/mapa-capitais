# 🚗 Simulador de Rotas e Custos entre Capitais

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Aplicação web interativa para planejamento de viagens rodoviárias entre capitais, inspirada na experiência visual e no fluxo de solicitação de corridas da **Uber**. O usuário escolhe os pontos do trajeto, informa o preço do combustível e o consumo médio do veículo, e o sistema calcula a rota ideal e o custo total estimado da viagem.

---

## 🧠 Como Funciona

1. **Seleção de Capitais:** A partir da base estruturada em `capitais.json`, o usuário define as capitais que fazem parte do itinerário.
2. **Parâmetros do Veículo e Combustível:** O usuário informa o valor do litro do combustível e a autonomia média do veículo ($\text{km/L}$).
3. **Confirmação e Cálculo de Rota:** Ao confirmar a solicitação, o algoritmo processa as conexões/distâncias entre as capitais e apresenta:
   - O **trajeto completo** a ser percorrido;
   - A **distância total** da viagem;
   - O **custo financeiro total** estimado com combustível.

---

## ✨ Funcionalidades

- **Interface Inspirada na Uber:** Fluxo intuitivo de seleção de destino, configuração de parâmetros e tela de confirmação de trajeto.
- **Cálculo Dinâmico de Custos:** Estimativa em tempo real baseada na distância da rota, autonomia do veículo ($\text{km/L}$) e preço do combustível.
- **Base de Dados em JSON:** Leitura e processamento assíncrono das capitais e suas conexões a partir do arquivo `capitais.json`.
- **Responsividade:** Layout limpo e adaptável desenvolvido com CSS puro.

---

## 📂 Estrutura do Projeto

```text
NOME-DO-REPOSITORIO/
├── index.html      # Estrutura da interface e formulários de entrada
├── style.css       # Estilização inspirada na identidade visual da Uber
├── script.js       # Lógica de cálculo de rota, consumo e manipulação do DOM
└── capitais.json   # Base de dados com capitais, distâncias e conexões
```

---

## 💻 Como Executar Localmente

> **Nota:** Como a aplicação utiliza `fetch` para carregar os dados do arquivo `capitais.json`, é necessário executá-la através de um servidor local para evitar bloqueios de segurança (CORS) do navegador.

1. **Clone este repositório:**
   ```bash
   git clone [https://github.com/bialboo/NOME-DO-REPOSITORIO.git](https://github.com/bialboo/NOME-DO-REPOSITORIO.git)
   ```

2. **Abra a pasta do projeto no VS Code.**

3. **Inicie com o Live Server:**
   - Clique com o botão direito no arquivo `index.html` e selecione **Open with Live Server** (ou utilize qualquer servidor HTTP local de sua preferência).

---

## 🎓 Contexto Acadêmico

Projeto desenvolvido durante a graduação em **Ciência da Computação (UNESC)**, unindo lógica de algoritmos para determinação de rotas, manipulação de dados em JSON e design de interfaces front-end com foco em experiência do usuário (UI/UX).

## 📸 Demonstração

<img width="1332" height="909" alt="Captura de Tela (63)" src="https://github.com/user-attachments/assets/de6cfe4e-1438-4e8d-b694-dce34a2fc636" />
