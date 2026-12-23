import { Request, Response } from "express";
import {createUserService, getAllUsersService, getUserByIdService, updateUserService, deleteUserService } from '../services/user.service.ts'


export function createUserController(req: Request, res: Response) {

    const {name, email, password} = req.body

    if(!name || !email || !password) {
        return res.status(400).json({
            message: "Algo de errado! Verifique todos os campos e tente novamente!"
        });
    }

    const newUser = createUserService(name,email,password);
    return res.status(201).json({
        message: 'Usuário criado com sucesso!', user: newUser
    });


}

export function getUserByIdController(req: Request, res: Response) {
    const id = Number(req.params.id);

    if(Number.isNaN(id)) {
        return res.status(400).json({
            message: 'ID Inválido , informe um numero!'
        });
    }

    const user = getUserByIdService(id);

    if(!user) {
        return res.status(404).json({
            message: 'Usuário não encontrado!'
        });
    }

    return res.status(200).json({
        user
    });
}

export function getAllUsersController(req: Request, res: Response) {
    const users = getAllUsersService()

    if(!users) return res.status(400).json({message: 'Algo de errado'});

    return res.status(200).json({
        users
    })
}

export function updateUserController(req: Request, res: Response) {
    const id = Number(req.params.id);

    if(Number.isNaN(id)) {
        return res.status(400).json({
            message: 'Número inválido! Tente novamente'
        });
    }

    const {name, email , password} = req.body;

    if(!name || !email || !password) {
        return res.status(404).json({
            message: 'Campos inválidos! Verifique os campos e tente novamente!'
        });
    }

    const updateUser = updateUserService(id, name, email, password);

    if(!updateUser) {
        return res.status(404).json({
            message: 'Usuário não encontrado!'
        });
    }

    return res.status(200).json({
        message: 'Usuário atualizado com sucesso!',
        user: updateUser

    });
}

export function deleteUserController(req: Request, res: Response) {
    const id = Number(req.params.id);

    if(Number.isNaN(id)) {
        res.status(400).json({
            message: 'Número inválido! Tente novamente'
        });
    }

    const deleted = deleteUserService(id)

    if(!deleted) {
        res.status(404).json({
            message: 'Usuário não encontrado'
        });
    }

    return res.status(200).json({
        message: 'Usuário deletado com sucesso!'
    });
}
