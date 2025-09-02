const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get("/produtos/:pagina", (req, res) => {
    try {

        const { pagina } = req.params;

        paginaNum = parseInt(pagina);

        if (paginaNum == undefined) {
            return res.status(404).send("Página não encontrada");
        }

        const data = fs.readFileSync("./produtos.json");
        let produtos = JSON.parse(data);

        switch (paginaNum) {
            case 1:
                produtos = produtos.slice(0, 10);
                break;
            case 2:
                produtos = produtos.slice(10, 20);
                break;
            case 3:
                produtos = produtos.slice(20, 30);
                break;
            default:
                res.status(404).send("Página não encontrada")
        }
        return res.status(400).json(produtos);


    } catch (error) {
        console.error(`Erro ao processar o arquivo: ${error}`);
        return res.status(500).json({mensagem: "Erro interno do servidor"});
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});