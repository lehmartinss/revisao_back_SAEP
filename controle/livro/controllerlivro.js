/**********************************************************************************************
 * Objetivo: Controller responsavel pela regra de negocio do CRUD do jogo 
 * Data: 13/02/205
 * Autor: Marcel
 * Versão: 1.0
 *********************************************************************************************/

// Import do arquivo de configuração para message e status code 
const MESSAGE = require('../../modulo/config.js')

//Import do DAO para realizar o CRUD  no BD
const livroDAO= require('../../model/DAO/livro.js')


 // Função para inserir um novo jogo
 const inserirLivro = async function(livro, contentType){
   try {
      if(contentType == 'application/json'){

   
   if(
        livro.titulo            == undefined || livro.titulo            == '' || livro.titulo            == null || livro.titulo.length > 80 ||
        livro.data_publicacao == undefined || livro.data_publicacao == '' || livro.data_publicacao == null || livro.data_publicacao.length > 10 ||
        livro.quantidade         == undefined || livro.quantidade          == '' || livro.quantidade          == null || livro.quantidade.length > 10 ||
        livro.isbn         == undefined || livro.isbn  == '' ||  livro.isbn .length > 10 
       
   ){
      return MESSAGE.ERROR_REQUIRED_FIELDS //400
   }else{
      // Encaminha os dados do novo jogo para ser inserido no BD 
      let resultLivro = await livroDAO.insertLivro(livro)

      if(resultLivro)
         return MESSAGE.SUCESS_CREATED_ITEM //201
      else
      return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500


   }
   }else{
      return MESSAGE.ERROR_CONTENT_TYPE //415
   }

} catch (error) {
      return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER //500
}
}

 // Função para atualizar um novo jogo 
 const atualizarLivro = async function(livro,id,contentType){
   try {
      if(contentType == 'application/json'){

         if(
            livro.titulo            == undefined || livro.titulo            == '' || livro.titulo            == null || livro.titulo.length > 80 ||
            livro.data_publicacao == undefined || livro.data_publicacao == '' || livro.data_publicacao == null || livro.data_publicacao.length > 10 ||
            livro.quantidade         == undefined || livro.quantidade          == '' || livro.quantidade          == null || livro.quantidade.length > 10 ||
            livro.isbn         == undefined || livro.isbn  == '' ||  livro.isbn .length > 10 ||
            id                   == undefined || id                   == ''    || id == null                   || isNaN(id)                || id<=0

         ){
            return MESSAGE.ERROR_REQUIRED_FIELDS //400
         }else{
            //Validar se o ID existe no BD
            let resultLivro = await buscarLivro(parseInt(id))

            if(resultLivro.status_code == 200){
               //Update
               //Adiciona um atributo ID no JSON para encaminhar ID da requisição
               livro.id = parseInt(id)
               let result = await livroDAO.updateLivro(livro)

               if(result){
                  return MESSAGE.SUCESS_UPDATE_ITEM //200
               }else{
                  return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500
               }

            }else if(resultLivro.status_code == 404){
               return MESSAGE.ERROR_NOT_FOUND //404
            }else{
               return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER //500
            }
         }
      }else{
         return MESSAGE.ERROR_CONTENT_TYPE // 415
      }

   } catch (error) {
      return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER //500
   }
}

// Função para excluir um novo jogo 
const excluirLivro = async function(id){
   try {

      if(id == undefined || id ==  '' || isNaN(id)){
         return MESSAGE.ERROR_REQUIRED_FIELDS
      }

      if(id){
         let verificacao = await livroDAO.selectByIdLivro(id)
         let resultLivro = await livroDAO.deleteLivro(id)

         if (verificacao!= false || typeof(verificacao) == 'object'){

            if(verificacao.length > 0){
               if(resultLivro){
                  return MESSAGE.SUCESS_DELETE_ID
               }else{
                  return MESSAGE.ERROR_NOT_DELETE
               }
            }else{
               return MESSAGE.ERROR_NOT_FOUND // 404
            }
            }else{
            return MESSAGE.ERROR_INTERNAL_SERVER_MODEL // 500
            }
      }
   } catch (error) {
      return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER // 500
   }
}

// Função para retornar todos os jogo
const listarLivro = async function(){

   try {
      let dadosLivro = {}

       //Chama a função para retornar os dados do jogo 
   let resultLivro = await livroDAO.selectAllLivro()

   if (resultLivro != false || typeof(resultLivro) == 'object'){

   if(resultLivro.length > 0){
      dadosLivro.status = true
      dadosLivro.status_code = 200
      dadosLivro.items = resultLivro.length
      dadosLivro.titulo = resultLivro

      return dadosLivro //200
   }else{
      return MESSAGE.ERROR_NOT_FOUND // 404
   }
   }else{
   return MESSAGE.ERROR_INTERNAL_SERVER_MODEL // 500
   }
   } catch (error) {
      return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER // 500
   }
   

}

// Função para buscar um jogo
const buscarLivro = async function(id){
   try {
      let dadosLivro = {}

      if(id == undefined || id ==  '' || isNaN(id)){
         return MESSAGE.ERROR_REQUIRED_FIELDS
      }

      let resultLivro = await livroDAO.selectByIdLivro(id)

      if (resultLivro != false || typeof(resultLivro) == 'object'){

         if(resultLivro.length > 0){
            dadosLivro.status = true
            dadosLivro.status_code = 200
            dadosLivro.items = resultLivro.length
            dadosLivro.titulo = resultLivro
      
            return dadosLivro //200
         }else{
            return MESSAGE.ERROR_NOT_FOUND // 404
         }
         }else{
         return MESSAGE.ERROR_INTERNAL_SERVER_MODEL // 500
         }
      
   } catch (error) {
      return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER // 500
   }
}

module.exports = {
inserirLivro,
atualizarLivro,
excluirLivro,
listarLivro,
buscarLivro
}