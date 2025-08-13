import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Task = sequelize.define('Task',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:true
    },
    title:{
        type:DataTypes.STRING,
        allowNull: false //ALLOWNULL (false) significa que o campo é obrigatorio.
    },
    description:{
        type: DataTypes.TEXT,
        allowNull: true // 'allowNull: true' (o padrão) significa que este campo é opcional.
    },
    completed:{
        type: DataTypes.BOOLEAN,
        defaultValue: false //Valor padrao nesse campo
    },
    timestaps: true
});

export default Task;