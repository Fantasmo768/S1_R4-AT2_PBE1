const express = require('express'); // Importando a biblioteca express
const fs = require('fs'); // Importando a biblioteca require
const app = express(); // Instância do express
const PORT = 8081; // Porta do servidor

app.get("/usuarios", (req, res) => {

    try {
        const data = fs.readFileSync("./usuarios.json", "utf-8"); //Importando o arquivo json para a constante data

        let usuarios = JSON.parse(data); //Transformando a constante data em JS no variável usuarios

        return res.status(200).json(usuarios); //Retornando os usuários
    } catch (error) { //Capturando o erro, exibindo ele no console e retornando ao servidor
        console.error(`Erro ao processar os usuários: ${error}`)
        return res.status(500).json({ message: "Erro interno no servidor!" })
    }
})

//Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`);
});