const express= require('express');
const morgan = require('morgan');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');


dotenv.config();
connectDB();
const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));


// app.get('/test', (req,res) =>{
//     res.status(200).send(`testing request re again cofhjdkls;'ars d0tenv`);
// })

app.use('/api/v1/test1', require('./routes/testRouter'))

// user
app.use('/api/v1/user', require('./routes/userRoute'))

// app.use('/api/v1/login', require('./routes/userRoute'))

// create

app.use('/api/v1/todo', require('./routes/todoRoute'))
const Port = process.env.PORT ||8080;


app.listen(Port, () =>{
    console.log(`server is runnning on the ${process.env.PORT} port number`)
})
