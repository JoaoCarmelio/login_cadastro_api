import express from 'express';
import cors from 'cors';
import publicRouter from './routes/public.router.js';


const app = express();
const PORT = (process.env.PORT) || 3000;

app.use(express.json());                                                                    
app.use(cors());
app.use(publicRouter)

/*
app.use('/statusHealth', (req , res) => {
    res.status(200).json({
        status: 'Ok!',
        message: 'Servidor esta funcionando!'
    });
});
*/

app.listen(PORT, () => {
    console.log(`Servidor rodando corretamente na porta ${PORT}`);
})




