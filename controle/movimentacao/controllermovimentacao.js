
// Import do arquivo de configuração para message e status code 
const MESSAGE = require('../../modulo/config.js')

//Import do DAO para realizar o CRUD  no BD
const movimentacaoDAO= require('../../model/DAO/movimentacao.js')


 // Função para inserir um novo jogo
 const inserirMovimentacao = async function(movimentacao, contentType){
   try {
      if(contentType == 'application/json'){

   
   if(
      movimentacao.id_movimentacao            == undefined || movimentacao.id_movimentacao            == '' || movimentacao.id_movimentacao           == null || movimentacao.id_movimentacao.length > 80 ||
      movimentacao.id_usuario == undefined || movimentacao.id_usuario == '' || movimentacao.id_usuario == null || movimentacao.id_usuario.length > 10 ||
      movimentacao.id_livro        == undefined || movimentacao.id_livro          == '' || movimentacao.id_livro          == null || movimentacao.id_livro.length > 10 ||
      movimentacao.quantidade       == undefined || movimentacao.quantidade         == '' ||  movimentacao.quantidade         == null ||  movimentacao.quantidade.length > 10 ||
      movimentacao.data_movimentacao         == undefined || movimentacao.data_movimentacao  == '' ||  movimentacao.data_movimentacao.length > 10 
       
   ){
      return MESSAGE.ERROR_REQUIRED_FIELDS //400
   }else{
      // Encaminha os dados do novo jogo para ser inserido no BD 
      let resultMovimentacao = await movimentacaoDAO.insertMovimentacao(movimentacao)

      if(resultMovimentacao)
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
 const atualizarMovimentacao = async function(movimentacao,id,contentType){
   try {
      if(contentType == 'application/json'){

         if(
            movimentacao.id_movimentacao            == undefined || movimentacao.id_movimentacao            == '' || movimentacao.id_movimentacao           == null || movimentacao.id_movimentacao.length > 80 ||
      movimentacao.id_usuario == undefined || movimentacao.id_usuario == '' || movimentacao.id_usuario == null || movimentacao.id_usuario.length > 10 ||
      movimentacao.id_livro        == undefined || movimentacao.id_livro          == '' || movimentacao.id_livro          == null || movimentacao.id_livro.length > 10 ||
      movimentacao.quantidade       == undefined || movimentacao.quantidade         == '' ||  movimentacao.quantidade         == null ||  movimentacao.quantidade.length > 10 ||
      movimentacao.data_movimentacao         == undefined || movimentacao.data_movimentacao  == '' ||  movimentacao.data_movimentacao.length > 10 ||
            id                   == undefined || id                   == ''    || id == null                   || isNaN(id)                || id<=0

         ){
            return MESSAGE.ERROR_REQUIRED_FIELDS //400
         }else{
            //Validar se o ID existe no BD
            let resultMovimentacao = await buscarMovimentacao(parseInt(id))

            if(resultMovimentacao.status_code == 200){
               //Update
               //Adiciona um atributo ID no JSON para encaminhar ID da requisição
               movimentacao.id = parseInt(id)
               let result = await movimentacaoDAO.updateMovimentacao(movimentacao)

               if(result){
                  return MESSAGE.SUCESS_UPDATE_ITEM //200
               }else{
                  return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500
               }

            }else if(resultMovimentacao.status_code == 404){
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
const excluirMovimentacao = async function(id){
   try {

      if(id == undefined || id ==  '' || isNaN(id)){
         return MESSAGE.ERROR_REQUIRED_FIELDS
      }

      if(id){
         let verificacao = await movimentacaoDAO.selectByIdMovimentacao(id)
         let resultMovimentacao = await movimentacaoDAO.deleteMovimenntacao(id)

         if (verificacao!= false || typeof(verificacao) == 'object'){

            if(verificacao.length > 0){
               if(resultMovimentacao){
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
const listarMovimentacao = async function(){

   try {
      let dadosMovimentacao = {}

       //Chama a função para retornar os dados do jogo 
   let resultMovimentacao = await livroDAO.selectAllLivro()

   if (resultMovimentacao != false || typeof(resultMovimentacao) == 'object'){

   if(resultMovimentacao.length > 0){
      dadosMovimentacao.status = true
      dadosMovimentacao.status_code = 200
      dadosMovimentacao.items = resultMovimentacao.length
      dadosMovimentacao.quantidade = resultMovimentacao

      return dadosMovimentacao //200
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
const buscarMovimentacao = async function(id){
   try {
      let dadosMovimentacao = {}

      if(id == undefined || id ==  '' || isNaN(id)){
         return MESSAGE.ERROR_REQUIRED_FIELDS
      }

      let resultMovimentacao = await movimentacaoDAO.selectByIdMovimentacao(id)

      if (resultMovimentacao != false || typeof(resultMovimentacao) == 'object'){

         if(resultMovimentacao.length > 0){
            dadosMovimentacao.status = true
            dadosMovimentacao.status_code = 200
            dadosMovimentacao.items = resultMovimentacao.length
            dadosMovimentacao.quantidade = resultMovimentacao
      
            return dadosMovimentacao //200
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
inserirMovimentacao,
atualizarMovimentacao,
excluirMovimentacao,
listarMovimentacao,
buscarMovimentacao
}