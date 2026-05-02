import { Request, Response } from "express";

export const getUser = (req: Request, res: Response) => {
    const user = [
        { id: 1, name: "Panji"},
        { id: 2, name: "Davi"}
    ];
    res.json({
        status: "Success",
        data: user
    });
};

export const createUser = (req: Request, res: Response) => {
    const { name } = req.body;

    res.status(201).json({
        status: "Success",
        message: `User ${name} berhasil dibuat`
    });
};