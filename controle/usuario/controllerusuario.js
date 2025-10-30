
// Import do arquivo de configuração para message e status code 
const MESSAGE = require('../../modulo/config.js')

//Import do DAO para realizar o CRUD  no BD
const usuarioDAO= require('../../model/DAO/usuario.js')


 // Função para inserir um novo jogo
 const inserirUsuario = async function(usuario, contentType){
   try {
      if(contentType == 'application/json'){

   
   if(
    usuario.login            == undefined || usuario.login            == '' || usuario.login            == null || usuario.login.length > 80 ||
    usuario.senha == undefined || usuario.senha == '' || usuario.senha == null || usuario.senha.length > 10 
  
       
   ){
      return MESSAGE.ERROR_REQUIRED_FIELDS //400
   }else{
      // Encaminha os dados do novo jogo para ser inserido no BD 
      let resultUsuario = await usuarioDAO.insertUsuario(usuario)

      if(resultUsuario)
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
 const atualizarUsuario = async function(usuario,id,contentType){
   try {
      if(contentType == 'application/json'){

         if(
            usuario.login            == undefined || usuario.login            == '' || usuario.login            == null || usuario.login.length > 80 ||
            usuario.senha == undefined || usuario.senha == '' || usuario.senha == null || usuario.senha.length > 10 ||
            id                   == undefined || id                   == ''    || id == null                   || isNaN(id)                || id<=0

         ){
            return MESSAGE.ERROR_REQUIRED_FIELDS //400
         }else{
            //Validar se o ID existe no BD
            let resultUsuario = await buscarUsuario(parseInt(id))

            if(resultUsuario.status_code == 200){
               //Update
               //Adiciona um atributo ID no JSON para encaminhar ID da requisição
               usuario.id = parseInt(id)
               let result = await usuarioDAO.updateUsuario(usuario)

               if(result){
                  return MESSAGE.SUCESS_UPDATE_ITEM //200
               }else{
                  return MESSAGE.ERROR_INTERNAL_SERVER_MODEL //500
               }

            }else if(resultUsuario.status_code == 404){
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
const excluirUsuario = async function(id){
   try {

      if(id == undefined || id ==  '' || isNaN(id)){
         return MESSAGE.ERROR_REQUIRED_FIELDS
      }

      if(id){
         let verificacao = await usuarioDAO.selectByIdUsuario(id)
         let resultUsuario = await usuarioDAO.deleteUsuario(id)

         if (verificacao!= false || typeof(verificacao) == 'object'){

            if(verificacao.length > 0){
               if(resultUsuario){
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
const listarUsuario = async function(){

   try {
      let dadosUsuario = {}

       //Chama a função para retornar os dados do jogo 
   let resultUsuario = await usuarioDAO.selectAllUsuario()

   if (resultUsuario != false || typeof(resultUsuario) == 'object'){

   if(resultUsuario.length > 0){
    dadosUsuario.status = true
    dadosUsuario.status_code = 200
    dadosUsuario.items = resultUsuario.length
    dadosUsuario.login = resultUsuario

      return dadosUsuario //200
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
const buscarUsuario = async function(id){
   try {
      let dadosUsuario = {}

      if(id == undefined || id ==  '' || isNaN(id)){
         return MESSAGE.ERROR_REQUIRED_FIELDS
      }

      let resultUsuario = await usuarioDAO.selectByIdUsuario(id)

      if (resultUsuario != false || typeof(resultUsuario) == 'object'){

         if(resultUsuario.length > 0){
            dadosUsuario.status = true
            dadosUsuario.status_code = 200
            dadosUsuario.items = resultUsuario.length
            dadosUsuario.login = resultUsuario
      
            return dadosUsuario //200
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
inserirUsuario,
atualizarUsuario,
excluirUsuario,
listarUsuario,
buscarUsuario
}