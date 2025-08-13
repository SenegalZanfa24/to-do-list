import { Sequelize } from "sequelize";


//criar a conexão com o banco
const sequelize = new Sequelize({
    dialect: 'sqlite',
    //Informa ao Sequelize qual driver de 
    // banco de dados 
    // ele deve usar por baixo dos panos
    storage: './database.sqlite'
    //Específico para o SQLite.
    // Define o nome e a localização do arquivo do banco de dados. O ./ 
    // significa que o arquivo será criado na raiz do nosso projeto.
});



export default sequelize;

