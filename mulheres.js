const express = require('express') //aqui estou iniciando o express
const router = express.Router() //aqui estou configurando a primeira parte da rota
const cors = require('cors') //aqui estou trazendo o pacote cors que permite consumir essa API no frontend
const conectaBancoDeDados = require('./bancoDeDados') //aqui estou ligando ao arquivo bancodeDados
conectaBancoDeDados() //estou chamando a função que conecta ao banco de dados

const Mulher = require('./mulherModel') 

const app = express() //aqui estou iniciando o app
app.use(express.json()) 
app.use(cors()) //aqui estou falando para o app usar o cors, ou seja, permitir que outras aplicações acessem essa API

const porta = 3333 //Aqui estou criando a porta

//Aqui estou criando a lista inicial de mullheres, com nome, imagem e minibio. Essa lista será retornada quando a rota /mulheres for acessada.


//GET
async function mostraMulheres(request, response) {
   try {
        const mulheresVindasDoBancoDeDados = await Mulher.find() //Aqui estamos usando o método find() do modelo Mulher para buscar todas as mulheres armazenadas no banco de dados. O resultado é uma promessa (Promise) que, quando resolvida, retorna um array de objetos representando as mulheres encontradas.
        response.json(mulheresVindasDoBancoDeDados)
   } catch (erro) {
        console.log(erro)
   }

}

//POST
async function criaMulher(request, response) {
    const novaMulher = new Mulher({
        nome: request.body.nome,
        imagem: request.body.imagem,
        minibio: request.body.minibio,
        citacao: request.body.citacao
    })

    try{
        const mulherCriada = await novaMulher.save() 
        response.status(201).json(mulherCriada)
    } catch (erro) {
        console.log(erro)
    }
}

//PATCH
async function corrigeMulher(request, response) {
  try {
      const mulherEncontrada = await Mulher.findById(request.params.id) 

      if (request.body.nome) {
        mulherEncontrada.nome = request.body.nome

      }

      if (request.body.minibio) {
        mulherEncontrada.minibio = request.body.minibio

      }

      if (request.body.imagem) {
        mulherEncontrada.imagem = request.body.imagem

      }

      if (request.body.citacao) {
        mulherEncontrada.citacao = request.body.citacao

      }

  const mulherAtualizada = await mulherEncontrada.save()
  response.json(mulherAtualizada)

 }catch (erro) {
        console.log(erro)
      }


//DELETE

function deletaMulher(request, response) {

 function todasMenosEla(mulher) {
   if (mulher.id !== request.params.id) {
     return mulher

   }

 }

 const mulheresQueFicaram = mulheres.filter(todasMenosEla)

 response.json(mulheresQueFicaram)

 }

}

//DELETE
async function deletaMulher(request, response) {
  try {
      await Mulher.findByIdAndDelete(request.params.id) 
      response.json({ mensagem: 'Mulher deletada com sucesso!' })
  } catch (erro) {
      console.log(erro)
  } 
}

//PORTA
function mostraPorta() {  
        console.log("Servidor criado e rodando na porta", porta)   
    }

    app.use(router.get('/mulheres', mostraMulheres)) //Configurei rota GET /mulheres
    app.use(router.post('/mulheres', criaMulher)) //Configurei rota POST /mulheres
    app.use(router.patch('/mulheres/:id', corrigeMulher)) //Configurei rota PATCH /mulheres/:id
    app.use(router.delete('/mulheres/:id', deletaMulher)) //Configurei rota DELETE /mulheres/:id
    app.listen(porta, mostraPorta)//Servidor ouvindo a porta e mostrando a mensagem de que o servidor está rodando.