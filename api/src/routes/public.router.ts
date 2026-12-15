import {Router} from 'express';


// dados temporarios - depois serão movidos 
// usando uma interface para ter um contrato(padrão)
let nextId = 1;

interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
}

const users: IUser[] = [];

const publicRouter = Router();

publicRouter.get('/statusHealth', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Rota funcionando!'
    })
});

publicRouter.get('/users', (req, res) => {
    return res.status(200).json({users});
})

publicRouter.post('/users',(req, res) => {
   const {name, email, password} = req.body

   if(!name || !email || !password) {
    return res.status(400).json({
        message: 'Campos são obrigatórios! Tente de novo!'
    })
   } 

   const newUser: IUser = {
    id: nextId++,
    name,
    email,
    password
   }

   users.push(newUser);
   
   return res.status(201).json({
    message: 'Usuário criado com sucesso!'
   });

   

})

export default publicRouter;