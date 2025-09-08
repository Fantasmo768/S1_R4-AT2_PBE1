const express = require('express'); // Importando a biblioteca express
const fs = require('fs'); // Importando a biblioteca require
const app = express(); // Instância do express
const PORT = 8081; // Porta do servidor

app.get("/eventos", (req, res) => {

    try {
        const data = fs.readFileSync("./eventos.json", "utf-8"); //Importando o arquivo json para a constante data

        let eventos = JSON.parse(data); //Transformando o data em JS na variável eventps

        const { dataEvento } = req.query; // Constante do QUERY da data do evento

        if (dataEvento) { // Se o usuário quiser filtrar a data ele realiza filtragem
            eventos = eventos.filter(
                evento => evento.data == dataEvento
            )
        }
        return res.status(200).json(eventos) //Retorna os eventos
    } catch (error) { //Caputra o erro, envia mensagem para o console e envia mensagem para o usuário
        console.error (`Erro ao ler o arquivo JSON: ${error}`);
        res.status(500).json({ message: "Erro interno no servidor!" });
    }
});

//Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando http://localhost:${PORT}`);
});