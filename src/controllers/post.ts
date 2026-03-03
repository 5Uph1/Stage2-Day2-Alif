import { prisma } from "../connections/client";
import { Request, Response } from "express";

export const getPosts = async (req:Request, res:Response) => {
    try {
        const posts = await prisma.post.findMany()
        res.status(200).json(posts)
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
}

export const getPost = async (req:Request, res:Response) => {
    try {
        const id = parseInt(req.params.id as string, 10)

        const post = await prisma.post.findUnique({ where: { id }})

        if(!post) {
            return res.status(400).json({
                message: "Data not found"
            })
        }
        res.status(200).json(post)
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
}

export const updatePost = async (req:Request, res:Response) => {
    try {
        const id = parseInt(req.params.id as string, 10)
        const { title, content } = req.body

        const post = await prisma.post.update({
            where: { id }, 
            data: { 
                title: title ? title : undefined,
                content: content ? content : undefined
            }
        })

        res.status(201).json(post)
    } catch (error) {
        res.status(500).json({
            error: "Failed to update"
        })
    }
}

export const createPost = async (req:Request, res:Response) => {
    try {
        const { title, content, userId } = req.body
        const parsedUserId = parseInt(userId, 10)

        if (!title || !content || !userId) {
            return res.status(400).json({
            error: "Title, content and userId are required"
            })
        }

        const user = await prisma.user.findUnique({
            where: { id: parsedUserId }
        })

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            })
        }

        const post = await prisma.post.create({
            data: {
                title: title,
                content: content,
                userId: parsedUserId
            }
        })

        res.status(201).json(post)
    } catch (error) {
        res.status(500).json({
            message: "Failed to create"
        })
    }
}

export const deletePost = async (req:Request, res:Response) => {
    try {
        const id = parseInt(req.params.id as string, 10)

        await prisma.post.delete({where: { id }})
        res.status(201).json({
            message: "Delete success"
        })
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete"
        })
    }
}