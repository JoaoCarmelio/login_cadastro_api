import {Router} from 'express';
import { createUserController, getAllUsersController,getUserByIdController, updateUserController, deleteUserController } from '../controllers/user.controller.ts';

export const publicRouter = Router();

publicRouter.get('/statusHealth', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Rota funcionando!'
    })
});

publicRouter.get('/users', getAllUsersController);

publicRouter.get('/user/:id', getUserByIdController);

publicRouter.post('/user', createUserController);

publicRouter.put('/user/:id', updateUserController);

publicRouter.delete('/user/:id', deleteUserController );




export default publicRouter;