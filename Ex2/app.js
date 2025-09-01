const express = require('express');
const fs = require('fs')
const app = express();
const PORT = 8081;

app.get("/usuarios", (req, res) => {

    try {
        const data = fs.readFileSync("./usuarios.json", "utf-8");

        let usuarios = JSON.parse(data);

        const { nomeUsuario } = req.query;
        if (nomeUsuario) {
        usuarios = usuarios.filter(
            usuario => usuario.nome.toLowerCase().includes(nomeUsuario.toLowerCase())
        )
    }
        return res.status(200).json(usuarios);
    } catch (error) {
        console.error(`Erro ao processar os usúarios: ${error}`)
        return res.status(500).json({ message: "Erro interno no servidor!" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`);
});