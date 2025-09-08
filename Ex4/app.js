const express = require('express'); // Importando a biblioteca express
const fs = require('fs'); // Importando a biblioteca require
const app = express(); // Instância do express
const PORT = 8081; // Porta do servidor

app.get("/livros", (req, res) => {
    try {

        const data = fs.readFileSync("livros.json", "utf-8"); //Importando o arquivo json para a constante data

        let livros = JSON.parse(data); // Transformando data em js na variável livros

        const { tituloLivro, autorLivro, anoLivro } = req.query; // constante das querys

        if (tituloLivro || autorLivro || anoLivro) { //Se algum dos querys existir ele vai realizar a filtragem

            if (isNaN(anoLivro)) { //Checando se ano é um número
                return res.status(400).json({mensagem: "O ano do livro não pode ser uma letra"});
            }

            if (tituloLivro) { //Se o query de título do livro existir ele filtra
                livros = livros.filter(
                    livro => livro.titulo.toLowerCase().includes(tituloLivro.toLowerCase())
                );
            }
            if (autorLivro) { //Se o query de auto do livro existir ele filtra
                livros = livros.filter(
                    livro => livro.autor.toLowerCase().includes(autorLivro.toLowerCase())
                );
            }
            if (anoLivro) { //Se o query de ano do livro existir ele filtra
                livros = livros.filter(
                    livro => livro.ano >= anoLivro
                );
            }
        }
        return res.status(200).json(livros)
    } catch (error) { //Capturando o erro, exibindo no console e alertando o usuário
        console.error(`Erro ao ler o arquivo JSON: ${error}`);
        res.status(500).json({ message: "Erro interno no servidor!" });
    }
})

//Iniciando o servidor
app.listen(PORT, () => {
    console.log("Servido aberto em http://localhost:8081");
});