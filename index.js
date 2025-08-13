import express, { request, response } from "express";
import cors from "cors";
//Importaçoes novas 
import sequelize from "./config/database.js";
import Task from "./models/Task.js";

const app = express();
const port = 3333;


app.use(cors());
app.use(express.json());



//TESTAR A CONEXÃO 
try {
    await sequelize.authenticate()
console.log('Coneão com o banco de dados foi estabelecida');
await sequelize.sync();
console.log("Todos os modelos foram sicronizados com sucesso.");

} catch (error) {
    console.error('Não foi possivel conectar com o banco de dados:',error);

}
// ROTAS e app.listen

app.post('/tasks', async (request,response)=>{
    try {
        const {title, description,completed} = request.body;
        const newTask = await Task.create({ title, description, completed});
        response.status(201).json(newTask);
    } catch (error) {
        response.status(400).json({message: ' Erro ao criar a tarefa', error: error.message});
    }
})

app.get('/tasks', async (request,response)=>{
    try {
        const tasks = await Task.findAll();
        response.status(200).json(tasks);
    } catch (error) {
        response.status(404).json({message: 'Erro ao buscar as tarefas', error: error.message});
    }
});

app.get('/tasks/:id', async (request, response) =>{
    try {
        const {id} = request.params;
        const task = await Task.findByPk(id); 
        if (task) {
            response.status(200).json(task);
        } else {
            response.status(404).json({message: 'tarefa não foi encontrada'});
        }
    } catch (error) {
        response.status(500).json({message: 'Erro ao buscar a task', error: error.message});
    }
});

app.put('/tasks/:id', async (request, response)=>{
    try {
        const {id} = request.params;
        const { title, description, completed} = request.body;
        const task = await Task.findByPk(id);
        if (task) {
            task.title = title;
            task.description = description;
            task.completed = completed;
            await task.save();
            response.status(200).json(task);
        } else {
            response.status(404).json({message: 'Tarefa não encontrada'});
        }
    } catch (error) {
        response.status(400).json({message: 'Erro: ao atualizar a tarefa', error: error.message});
    }
});

app.delete('/tasks/:id', async (request,response)=>{
    	try {
		const { id } = request.params;
		const task = await Task.findByPk(id);
		if (task) {
			await task.destroy(); //ele remove a tarefa do banco 
			response.status(204).send(); // ok, mas sem corpo de resposta
		} else {
			response.status(404).json({ message: 'Tarefa não encontrada' });
		}
	} catch (error) {
		response.status(500).json({ message: 'Erro ao deletar a tarefa', error: error.message });
	}
});





app.get('/', (req, res)=> {
    res.send('Api crud está no ar e funcionando!');
});

app.listen(port,()=>{
    console.log(`servidor rodando em http://localhost:${port}`)
});

