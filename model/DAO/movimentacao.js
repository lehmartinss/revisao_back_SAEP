// Import da biblioteca do prisma client para executar scripts no BD 
const {PrismaClient} = require('@prisma/client')

//Instancia da classe do prisma client, para gerar um objeto
const prisma = new PrismaClient()

 // Função para inserir no Banco de Dados um novo jogo
    const insertMovimentacao = async function(movimentacao){
    try {
        
    let sql = `insert into tbl_movimentacao (
                                    id_movimentacao,
                                    id_usuario,
                                    id-livro
                                    quantidade,
                                    data_movimentacao
                                    ) values (
                                        '${movimentacao.id_movimentacao}',
                                        '${movimentacao.id_usuario}',
                                        '${movimentacao.id_livro}',
                                        '${movimentacao.quantidade}',
                                        '${movimentacao.data_movimentacao}'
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

// Função para atualizar no Banco de Dados um novo idioma existente
 const updateMovimentacao = async function(movimentacao){
    try {
        let sql = ` update tbl_movimentacao set
                                        movimentacao = '${movimentacao.id_movimentacao}',
                                        movimentacao = '${movimentacao.id_usuario}',
                                        movimentacao = '${movimentacao.id_livro}',
                                        movimentacao = '${movimentacao.quantidade}',
                                        movimentacao = '${movimentacao.data_movimentacao}'
                                    
                                 where id = ${movimentacao.id}`

        let result = await prisma.$executeRawUnsafe(sql)

        if(result)
            return true
        else
        return false
    
    } catch (error) {
        return false
    }
}

// Função para excluir no Banco de Dados um novo idioma existente
const deleteMovimenntacao = async function(id){
    try {
        let sql = `delete from tbl_movimentacao where id = ${id}`
        let result = await prisma.$executeRawUnsafe(sql)

            return result ? true : false

    } catch (error) {
        return false
    }
}

// Função para retornar no Banco de Dados uma lista de idiomas
const selectAllMovimentacao = async function(){
    try {
        
        // Script SQL para retornar os dados do BD
        let sql = 'select * from tbl_movimentacao order by id desc'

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

// Função para buscar no Banco de Dados um idioma pelo ID
const selectByIdMovimentacao = async function(id){
    try {
        let sql = `select * from tbl_movimentacao where id = ${id}`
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
    insertMovimentacao,
    updateMovimentacao,
    deleteMovimenntacao,
    selectAllMovimentacao,
    selectByIdMovimentacao
}

