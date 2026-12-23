import { rootCertificates } from "node:tls";

export interface IUser {
    id: number,
    name: string,
    email: string,
    password: string
}

export function getAllUsersService(): IUser[] {
    return users;
}

export function getUserByIdService(id: number): IUser | undefined {
    return users.find((user) => user.id === id);

}

let nextId = 1;
const users: IUser[] = [];

export function createUserService(name: string, email: string, password: string): IUser {
    const newUser: IUser = {
        id: nextId++,
        name,
        email,
        password
    };

    users.push(newUser);
    return newUser;
}

export function updateUserService(
    id: number,
    name: string,
    email: string,
    password: string
) : IUser | undefined {
    const user = users.find((user) => user.id === id);
 

    if(!user) {
        return undefined;
    }

    user.id = id;
    user.name = name;
    user.email = email;
    user.password = password;

    return user;


}

export function deleteUserService(id: number): boolean | undefined {
    const index = users.findIndex((user) => user.id === id);

    if(index === -1) {
        return false;
    }

    users.splice(index, 1);
    return true;
}








 





