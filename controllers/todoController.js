const todoModel = require("../models/todoModel");


// create todo
const createController = async (req,res) =>{
    try {
        const {title,description,createdBy}= req.body;
        console.log(title);
        console.log(description);
        console.log(createdBy)
        if(!title || !description){
            return res.status(500).send({
                success:false,
                message:'please provide title and description'
            })
        }

        const todo = new todoModel({title,description,createdBy});
        const result = await todo.save()
        res.status(201).send({
            success:true,
            message:'your task has been created',
            result
        })
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"error in create todo api",
            error
        })
    }
}

// get todo
const getTodoController = async (req, res) =>{
    // get user id
    const {userId} = req.params;
    // validation
    if(!userId){
        return res.status(404).send({
            success:false,
            message:"no user found with this id"
        })
    }
    // find task
    const todos = await todoModel.find({createdBy:userId})
    if(!todos){
        return res.status(404).send({
            success:true,
            message:'You have no todos'
        })
    }

    return res.status(200).send({
        success:true,
        message:'your todos',
        todos
    })
 
}


// delet api
const deleteTodoController = async (req,res) => {
    try {
        const{id} = req.params;
        if(!id){
            return res.status(404).send({
                success:false,
                message:"no todo found"
            })
        }
        // find id
        console.log(id);
    
        const todo = await todoModel.findByIdAndDelete({_id:id})
        
        if(!todo){
            return res.status(404).send({
                success:false,
                message:"no task fouond"
            })
        }

        res.status(200).send({
            success:true,
            message:'your task has been deleted'
        });
    } catch (error) {
        res.status(500).send({
            success:false,
            error,
            message:"Error in delete api"
        })
    }
}

// update todo
const updateTodoController = async (req,res) =>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(404).send({
                success:false,
                message:"plese provide tod id"
            })
        }
        const data = req.body;

        const todo = await todoModel.findByIdAndUpdate(id,{$set:data},{returnOrignal:false}) 
        res.status(200).send({
            success:true,
            message:"Your task has been updated",
            todo
        })
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"error in update api"
        })
    }
}

module.exports = {createController,getTodoController,deleteTodoController,updateTodoController}