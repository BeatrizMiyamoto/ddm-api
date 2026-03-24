import express from "express";

const app = express();
const porta = 3000;

app.get("/", (request, response) =>{
    response.send("Olá, mundo");
});

app.listen(porta, (request, response) =>{
    console.log(`Servidor rodando: http://127.0.0.1:${porta}`)
})

app.get("/usuario", (request, response) => {
    response.json({
        id: 1,
        nome: "Beatriz",
        profissao:"Aluna"
    })
});

app.get("/usuarios", (request, response) => {
    response.json([
    {
        id: 1,
        nome: "Larissa",
        profissao:"Advogada"
      },
      {
        id: 2,
        nome: "Lara",
        profissao: "secretária"
    },
    {
        id: 3,
        nome: "Leticia",
        profisso: "médica"

    }

]);

})



    



