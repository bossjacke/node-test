import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gmail: String
})


const students = mongoose.model('student', studentSchema);

app.post("/students", (req, res) => {
    const reqBody = req.body;

    const saveData = new students(reqBody);
    saveData.save();

    res.json(reqBody);


})
app.get("/students",  async(req,res)=> {
    const data = await students.find()
    res.json(data);
}  )

app.delete('/students/:id', async(req,res)=> {
    const id = req.params.id;

    await students.deleteOne({_id:id})
    res.json({
        "mge":"delete successfully"
    });
} )
app.put('/students/:id',async(req,res)=>{
    const id = req.params.id;
    await students.findByIdAndUpdate({_id:id},req.body);
    res.json(req.body)
})


app.listen(3001, (() => {
    mongoose.connect('mongodb://localhost:27017/uki-demo')
        .then(() => console.log("DB connected"))
        .catch(err => console.log(err))
    console.log('server running at http://localhost:3001/');

}))