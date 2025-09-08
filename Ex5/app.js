const express = require('express'); // Importando a biblioteca express
const fs = require('fs'); // Importando a biblioteca require
const app = express(); // Instância do express
const PORT = 8081; // Porta do servidor

app.get("/produtos/:pagina", (req, res) => {
    try {

        //Constantes de PATH e QUERY do servidor
        const { pagina } = req.params;
        const qtdPagina = req.query.qtdPagina || 10;

        //Checagem se a página é um número
        if (isNaN(pagina)) {
            return res.status(400).json({message: "Valor de página inválido!"});
        }

        // Transformando página em número
        let paginaNum = parseInt(pagina);

        const data = fs.readFileSync("./produtos.json"); //Importando o json para a constante data
        let produtos = JSON.parse(data); // Transformando o json em javascript na variável produtos

        //Váriaveis pro usuário conseguir definir quantos produtos ele quer que apareça, e qual página ele quer
        let qtdProdutos = produtos.length;
        let inicio = (paginaNum - 1) * qtdPagina; //Definindo o início dos produtos da página
        let fim = paginaNum * qtdPagina; //Definindo o final dos produtos da página
        produtos = produtos.slice(inicio, fim); //Definindo quais produtos vão aparecer

        //Checando se a página que o usuário colocar existe
        if (fim > qtdProdutos) {
            return res.status(404).json({message: "A página não existe!"});
        } 

        //Retornando os produtos para o usuário
        return res.status(200).json({mensagem: `Você está na pagina ${paginaNum}`, produtos});


    } catch (error) { //Caputrando o erro, exibindo ele no console enquanto aviso o usuário
        console.error(`Erro ao processar o arquivo: ${error}`);
        return res.status(500).json({mensagem: "Erro interno do servidor"});
    }
});

//Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});


//Código original

// const express = require('express');
// const fs = require('fs');
// const app = express();
// const PORT = 8081;

// app.get("/produtos/:pagina", (req, res) => {
//     try {

//         const { pagina } = req.params;

//         paginaNum = parseInt(pagina);

//         if (isNaN(pagina)) {
//            return res.status(400).json({message: "Valor de página inválido!"});
//        }

//         const data = fs.readFileSync("./produtos.json");
//         let produtos = JSON.parse(data);

//         switch (paginaNum) {
//             case 1:
//                 produtos = produtos.slice(0, 10);
//                 break;
//             case 2:
//                 produtos = produtos.slice(10, 20);
//                 break;
//             case 3:
//                 produtos = produtos.slice(20, 30);
//                 break;
//             default:
//                 res.status(404).send("Página não encontrada")
//         }
//         return res.status(400).json(produtos);


//     } catch (error) {
//         console.error(`Erro ao processar o arquivo: ${error}`);
//         return res.status(500).json({mensagem: "Erro interno do servidor"});
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Servidor rodando em http://localhost:${PORT}`)
// });