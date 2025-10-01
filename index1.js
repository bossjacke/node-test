import express, { json } from "express";
import fs from "fs";

const app = express();

app.use(express.json());

// const books =[ 
//     { "id":1, "names":"jansan", "bookName":"avenges"  },
//     { "id":2, "names":"samsan", "bookName":"spidermen"  }
//  ];

app.get('/book', (req, res) => {
    res.setHeader('Content-Type','application/json');
    const imBook = fs.readFileSync("book.json", { encoding: "utf-8", flag: "r" });
    const responseData = JSON.parse(imBook)
    res.json(responseData);
    // res.json( books )
});

// Get
app.get("/book/:id",(req,res)=>{
 
    const id = parseInt(req.params.id )
    console.log(typeof id);


    const imBook = fs.readFileSync("book.json", { encoding: "utf-8", flag: "r" });
    const responseData = JSON.parse(imBook)
       
    const filterData = responseData.filter((item)=>{
         if (item.id===id) {
            return item;

         }
    })
res.json(filterData);
})

// Post
app.post('/book',(req,res)=> {
    const reqBody = req.body
    console.log(reqBody);
    const data = fs.readFileSync('book.json');
    const responseData = JSON.parse(data);
    responseData.push(reqBody);
    fs.writeFileSync('book.json', JSON.stringify(responseData));
    res.send(reqBody);
});

// Delete
app.delete('/book/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const data = fs.readFileSync('book.json');
    const responseData = JSON.parse(data);
    const index = responseData.findIndex((item) => item.id === id);
    responseData.splice(index,1)
    fs.writeFileSync('book.json', JSON.stringify(responseData));
    res.send({
        message:"Book deleted"
    });
});

//Put
app.put("/book/:id",(req,res) => {
    const reqId =parseInt(req.params.id);
    const reqBody = req.body;

    const data = fs.readFileSync('book.json');
    const responseData = JSON.parse(data);

    let filterData = responseData.filter((item)=>{
        if (item.id===reqId) {
            return item;
            
        }
    })
    filterData = { ...filterData[0],...reqBody };

    // find Index
    const index = responseData.findIndex((item)=>{item.id===reqId});

    responseData[index] = filterData;

    fs.writeFileSync('book.json', JSON.stringify(responseData) );
    res.send(reqBody)


}  )



app.listen(3000, () => {
    console.log("server is running on http://localhost:3004/")
});




