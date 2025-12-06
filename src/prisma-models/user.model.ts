import { TAssignTasksToUserSchema } from "../controllers/assignTasksToUser.controller";
import { TGetAllUsersSchema } from "../controllers/users/getAllUsers.controller";
import { TLoginUserSchema } from "../controllers/users/loginUser.controller";
import { TSignUpUserSchema } from "../controllers/users/signupUser.controller";
import { prisma } from "../lib/prisma";

export async function createUser(data: TSignUpUserSchema) {

    const userFound = await prisma.users.findFirst({
        where: {
            OR: [
                {
                    email: data.email
                },
                {
                    username: data.username
                }
            ],
        }
    })

    const CreateUser = await prisma.users.create({
        data: {
            email: data.email,
            username: data.username,
            password: data.password,
        },
    });
    return CreateUser;
} 

export async function loginUser(data:TLoginUserSchema)
{
    const userFound = await prisma.users.findFirst({
        where:{
            username:data.username
        }
    });
    if(!userFound){
        throw new Error("User not found please register");
    }
    if(data.password !== userFound.password){
        throw new Error("username or password is invalid");
    }
    return userFound;
}

export async function getAllUsers(data: TGetAllUsersSchema){
    const userFound = await prisma.users.findFirst({
        where:{
            username:data.username

        }
    })
}

export async function getUserById(id: string) {
    const userFound = await prisma.users.findUnique({
        where: {
            id: id,
        },
    });
    return userFound;
}

export async function updateUserById(id: string, data: any) {
    const userFound = await prisma.users.update({
        where: {
            id: id,
        },
        data: data,
    });
    return userFound;
}

export async function deleteUser(id: string) {
    const userFound = await prisma.users.delete({
        where: {
            id: id,
        },
    });
    return userFound;
}

export async function AssignTasksToUser(data: TAssignTasksToUserSchema){
    const task = await prisma.tasks.update({
        where: {
            id: data.taskId
        },
        data: {
            
        }
    });
    return task;
}