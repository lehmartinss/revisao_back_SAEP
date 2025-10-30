
 // Import da biblioteca do prisma client para executar scripts no BD 
const {PrismaClient} = require('@prisma/client')

     //Instancia da classe do prisma client, para gerar um objeto
     const prisma = new PrismaClient()

 // Função para inserir no Banco de Dados uma nova empresa
    const insertTipoMovimentacao = async function(tipo){
    try {
        console.log(tipo)
        
    let sql = `insert into tipo_movimentacao (
                                   tipo
                                    ) values (
                                        '${tipo.tipo}'
                                        )`

//Executa o script SQL no BD e AGUARDA o retorno do BD                          
    let result = await prisma.$executeRawUnsafe(sql)

    if(result)
        return true
    else
        return false

    } catch (error) {
        console.log(error)
        return false
    }
}

 // Função para atualizar no Banco de Dados uma nova empresa existente
 const updateTipoMovimentacao = async function(tipo){
    try {
        let sql = ` update tipo_movimentacao set
                                        tipo = '${tipo.tipo}'
                                
                                 where id = ${tipo.id}`

        let result = await prisma.$executeRawUnsafe(sql)

        if(result)
            return true
        else
        return false
    
    } catch (error) {
        return false
    }
}

// Função para excluir no Banco de Dados uma nova empresa existente
const deleteTipoMovimentacao = async function(id){
    try {
        let sql = `delete from tipo_movimentacaowhere id = ${id}`
        let result = await prisma.$executeRawUnsafe(sql)

            return result ? true : false

    } catch (error) {
        return false
    }
}

// Função para retornar no Banco de Dados uma lista de empresas
const selectAllTipoMovimentacao = async function(){
    try {
        
        // Script SQL para retornar os dados do BD
        let sql = 'select * from tipo_movimentacao order by id desc'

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

// Função para buscar no Banco de Dados uma empresa pelo ID
const selectByIdTipoMovimentacao = async function(id){
    try {
        let sql = `select * from tipo_movimentacao where id = ${id}`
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
    insertTipoMovimentacao,
    updateTipoMovimentacao,
    deleteTipoMovimentacao,
    selectAllTipoMovimentacao,
    selectByIdTipoMovimentacao
}