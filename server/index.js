const express = require('express')
const app = express();
const cors = require('cors');
const pool = require('./db')


//middleware
app.use(cors());
app.use(express.json());

//Routes 
//Get all todos

//add todo
app.post('/todos', async (req, res) => {
    try {
        const {description} = req.body;
        const newTodo = await pool.query("INSERT INTO todo (description) VALUES($1)", [
            description
        ])
        res.json(newTodo.rows[0])
    } catch (error) {
       console.error(error.message) 
    }
})


app.listen(7777, () => {
    console.log('server has started on port 7777')
})