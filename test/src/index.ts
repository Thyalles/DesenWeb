//npm i -g typescript  -  instalar o typescript
//npx tsc index.ts  -  transpilação de typescript para javascript
//node index.js  -  executar o arquivo via terminal
//npx tsc --init  -  para iniciar o arquivo de configuração do TS

type produto = {
    id: number,
    nome: string,
    categoria: string,
    preco: number
}

const produtos: produto[] = [
    { id: 1, nome: 'Produto 1', categoria: 'Eletrônicos', preco: 100 },
    { id: 2, nome: 'Produto 2', categoria: 'Roupas', preco: 50 },
    { id: 3, nome: 'Produto 3', categoria: 'Eletrônicos', preco: 200 },
    { id: 4, nome: 'Produto 4', categoria: 'Livros', preco: 30 },
  ];

function simularGET (url: string, query: {categoria: string, precoMin: number}) {
    if(url !== "/produtos"){
        console.log("Não encontrado")
    }

    //callback ()=>{}  (Elemento, Index, Array)
    let prodFiltrados = produtos.filter((prod)=>{
        if (prod.categoria == query.categoria && prod.preco >= query.precoMin) {
            return prod
        }
    })

    return prodFiltrados

}

const prodsFilter = simularGET("/produtos", {categoria: "Roupas", precoMin: 1000})
console.log(prodsFilter)