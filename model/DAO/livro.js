/********************************************************************************************************************
 * Objetivo: Model responsável pelo CRUD de dados referente a jogos no banco de Dados
 * Data: 13/02/2025
 * Autor: Marcel
 * Versão: 1.0
 ***********************************************************************************************************************/

 // Import da biblioteca do prisma client para executar scripts no BD 
const {PrismaClient} = require('@prisma/client')

     //Instancia da classe do prisma client, para gerar um objeto
     const prisma = new PrismaClient()

 // Função para inserir no Banco de Dados um novo jogo
    const insertLivro= async function(livro){
    try {
        
    let sql = `insert into tbl_livro (
                                    titulo,
                                    data_publicacao,
                                    quantidade,
                                    isbn
                                    ) values (
                                        '${livro.titulo}',
                                        '${livro.data_publicacao}',
                                        '${livro.quantidade}',
                                        '${livro.isbn}'
                                        )`

//Executa o script SQL no BD e AGUARDA o retorno do BD                          
    let result = await prisma.$executeRawUnsafe(sql)

    if(result)
        return true
    else
        return false

    } catch (error) {
        //console.log(error)
        return false
    }
}


 // Função para atualizar no Banco de Dados um novo jogo existente
 const updateLivro = async function(livro){
    try {
        let sql = ` update tbl_livro set
                                        titulo = '${livro.titulo}',
                                        data_publicacao = '${livro.data_publicacao}',
                                        quantidade = '${livro.quantidade}',
                                        isbn = '${livro.isbn}'
                                        
                                 where id = ${livro.id}`

        let result = await prisma.$executeRawUnsafe(sql)

        if(result)
            return true
        else
        return false
    
    } catch (error) {
        return false
    }
}

// Função para excluir no Banco de Dados um novo jogo existente
const deleteLivro = async function(id){
    try {
        let sql = `delete from tbl_livro where id = ${id}`
        let result = await prisma.$executeRawUnsafe(sql)

            return result ? true : false

    } catch (error) {
        return false
    }
}

// Função para retornar no Banco de Dados uma lista de  jogo
const selectAllLivro = async function(){
    try {
        
        // Script SQL para retornar os dados do BD
        let sql = 'select * from tbl_livro order by id desc'

        // Executa o scrpt SQL e aguarda o retorno dos dados
        let result = await prisma.$queryRawUnsafe(sql)

        if(result)
            return result
        else
            return false
    } catch (error) {
        return false
    }
}

// Função para buscar no Banco de Dados uma jogo pelo ID
const selectByIdLivro = async function(id){
    try {
        let sql = `select * from tbl_livro where id = ${id}`
        let result = await prisma.$queryRawUnsafe(sql)

        if(result.length > 0)
            return result
        else
            return false

    } catch (error) {
        return false
    }
}

module.exports = {
    insertLivro,
    updateLivro,
    deleteLivro,
    selectAllLivro,
    selectByIdLivro
}
