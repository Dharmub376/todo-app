import { Request, Response } from "express";
import {z} from 'zod';

const AssignTasksToUserSchema = z.object({
    userId: z.number().min(1),
    taskId: z.number().min(1),
});

export type TAssignTasksToUserSchema = z.infer<typeof AssignTasksToUserSchema>;

export async function assignTasksToUserController(req:Request, res:Response  ) {
    const body = req.body;

    //validation
    const parsedData = AssignTasksToUserSchema.safeParse(body);
    if (!parsedData.success) {
        res.status(400).json({
            message: "invalid data",
            errors: parsedData.error
        });
        return;
    }
    // data is valid
    res.json({
        data: parsedData.data,
        message: "assigned task to user",
    });
}