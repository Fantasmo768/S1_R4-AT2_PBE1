const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get("/livros", (req, res) => {
    try {
        const data = fs.readFileSync("livros.json", "utf-8");

        let livros = JSON.parse(data);

        const { tituloLivro, autorLivro, anoLivro } = req.query;
        if (tituloLivro || autorLivro || anoLivro) {
            if (tituloLivro) {
                livros = livros.filter(
                    livro => livro.titulo.toLowerCase().includes(tituloLivro.toLowerCase())
                );
            }
            if (autorLivro) {
                livros = livros.filter(
                    livro => livro.autor.toLowerCase().includes(autorLivro.toLowerCase())
                );
            }
            if (anoLivro) {
                livros = livros.filter(
                    livro => livro.ano >= anoLivro
                );
            }
        }
        return res.status(200).json(livros)
    } catch (error) {
        console.error(`Erro ao ler o arquivo JSON: ${error}`);
        res.status(500).json({ message: "Erro interno no servidor!" });
    }
})

app.listen(PORT, () => {
    console.log("Servido aberto em http://localhost:8081")
})