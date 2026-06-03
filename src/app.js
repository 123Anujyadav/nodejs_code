//SERVER KO CREATE KRNA 

const express = require("express")


const app = express()

app.use(express.json())

/*
note = {
    title: "my first note",
    descreiption: "this is my first note"
}

const note = [
    {
        title: "my first note ",
        description: "this is my first note "
    },   
    {
        title: "my second note ",
        description: "this is my second note "
    }]
*/

const notes = []

//WE CAN CREATE A API POST AND THE NAME OF API IS /NOTES

app.post('/notes', (req,res) => {
    notes.push(req.body)
    res.status(201).json({message: "note createdvsuccessfuly"})
})

//WE CAN CREATE AN API GET AND THE NAME OF API IS /NOTES

app.get('/notes', (req,res) =>{

    res.status(200).json({
        message:"Notes fetch successfully",
        notes:notes
    })
})

//WE CAN CREATE AN API DELETE AND THE NAME OF API IS /NOTES AND INDEX ALSO REQUIRE TO DELETE 

app.delete('/notes/:index', (req, res) =>{

    const index = req.params.index

    delete notes[index]
    res.status(200).json({

        message :"notes deleted successfully"
    })

})

//WE CAN CREATE AN API PATCH TO UPDATE THE DESCRIPTION OF THE CONTENT AND IT ALSO REQUIRE INDEX

app.patch("/notes/:index", (req, res) =>{
    const index = req.params.index
    const description = req.body.description

    notes[index].description = description

    res.status(200).json({
        message:"note updated successfully"
    })
})
module.exports = app


// const mongoose = require("mongoose")

// async function connectDB(){

//     await mongoose.connect("mongodb+srv://backend:LNmoThkFgech9c1k@cluster0.iinvb4v.mongodb.net/anuj")

//     console.log("Connected to db")
// }


// module.exports = connectDB

RwHAWP3cOQrRxhyD
mongodb+srv://complete_backend:RwHAWP3cOQrRxhyD@cluster0.iinvb4v.mongodb.net/