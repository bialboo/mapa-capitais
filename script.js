// minheap fila de prioridade
class MinHeap {
    constructor() {
        this.values = [];
    }
    enqueue(val, priority) {
        this.values.push({ val, priority });
        this.values.sort((a, b) => a.priority - b.priority);
    }
    dequeue() {
        return this.values.shift();
    }
    isEmpty() {
        return this.values.length === 0;
    }
}

// grafo
class Grafo {
    constructor() {
        this.listaAdjacencia = {};
        this.pedagios = {};
    }

    seed(dadosJson) {
        this.listaAdjacencia = {};
        this.pedagios = {};
        dadosJson.forEach(item => {
            const capital = Object.keys(item)[0];
            const dados = item[capital];
            this.listaAdjacencia[capital] = dados.neighbors || {};
            this.pedagios[capital] = dados.toll || 0;
        });
    }

    caminhoMaisBarato(origem, destino, precoCombustivel, autonomia) {
        if (!this.listaAdjacencia[origem] || !this.listaAdjacencia[destino]) {
            return { erro: "Capital de origem ou destino não encontrada no mapa." };
        }

        const distancias = {};
        const anteriores = {};
        const filaPrioridade = new MinHeap();
        let caminho = [];

        for (let capital in this.listaAdjacencia) {
            distancias[capital] = Infinity;
            anteriores[capital] = null; 
        }

        distancias[origem] = 0;
        filaPrioridade.enqueue(origem, 0);

        while (!filaPrioridade.isEmpty()) {
            let atual = filaPrioridade.dequeue().val;

            if (atual === destino) {
                let temp = atual;
                while (temp) {
                    caminho.push(temp);
                    temp = anteriores[temp];
                }
                caminho.reverse();
                break;
            }

            if (distancias[atual] === Infinity) continue;

            for (let vizinho in this.listaAdjacencia[atual]) {
                let distanciaKm = this.listaAdjacencia[atual][vizinho];
                let custoCombustivel = (distanciaKm / autonomia) * precoCombustivel;
                
                let custoPedagio = (vizinho === destino) ? 0 : this.pedagios[vizinho];
                
                let custoDessaAresta = custoCombustivel + custoPedagio;
                let novoCusto = distancias[atual] + custoDessaAresta;

                if (novoCusto < distancias[vizinho]) {
                    distancias[vizinho] = novoCusto;
                    anteriores[vizinho] = atual;
                    filaPrioridade.enqueue(vizinho, novoCusto);
                }
            }
        }

        if (distancias[destino] === Infinity) {
            return { erro: "Rota inexistente (nenhum caminho encontrado)." };
        }

        return {
            rota: caminho,
            custoTotal: distancias[destino]
        };
    }
}

const grafo = new Grafo();

//leitura json
fetch('capitais.json')
    .then(resposta => {
        if (!resposta.ok) {
            throw new Error("Não encontrou o arquivo JSON");
        }
        return resposta.json();
    })
    .then(dados => {
        grafo.seed(dados);
        
        const datalist = document.getElementById('listaCapitais');
        if (datalist) {
            datalist.innerHTML = ''; 
            dados.forEach(item => {
                const capital = Object.keys(item)[0];
                const option = document.createElement('option');
                option.value = capital;
                datalist.appendChild(option);
            });
        }
        console.log("Cidades carregadas com sucesso!");
    })
    .catch(erro => {
        console.error(erro);
    });

// botao calcular rota
function calcularRota() {
    const origem = document.getElementById('origem').value.trim();
    const destino = document.getElementById('destino').value.trim();
    const preco = parseFloat(document.getElementById('preco').value);
    const autonomia = parseFloat(document.getElementById('autonomia').value);
    const divResultado = document.getElementById('resultado');

    if (Object.keys(grafo.listaAdjacencia).length === 0) {
        alert("O mapa ainda não foi carregado. Verifique o arquivo JSON.");
        return;
    }

    if (!origem || !destino || isNaN(preco) || isNaN(autonomia)) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const resultado = grafo.caminhoMaisBarato(origem, destino, preco, autonomia);
    divResultado.style.display = 'block';

    if (resultado.erro) {
        divResultado.innerHTML = `<strong>Aviso:</strong> ${resultado.erro}`;
        divResultado.style.borderLeftColor = '#e74c3c';
        divResultado.style.backgroundColor = '#fadbd8';
    } else {
        divResultado.innerHTML = `
            <strong>📍 Rota:</strong> ${resultado.rota.join(" ➔ ")}<br><br>
            <strong>💰 Custo Total Estimado:</strong> R$ ${resultado.custoTotal.toFixed(2)}
        `;
        divResultado.style.borderLeftColor = '#1abc9c';
        divResultado.style.backgroundColor = '#e8f8f5';
    }
}