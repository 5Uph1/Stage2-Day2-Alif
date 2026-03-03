import { Request, Response } from "express"
import { prisma } from "../connections/client"

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany()

    res.status(200).json(users)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" })
  }
}

export const getUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10)

  try {
    const user = await prisma.user.findUnique({
      where: { id },
    })

    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }

    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" })
  }
}

export const createUser = async (req: Request, res: Response) => {
  const { name } = req.body

  if (!name) {
    return res.status(400).json({ error: "Name is required" })
  }

  try {
    const user = await prisma.user.create({
      data: { name }
    })

    res.status(201).json(user)
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" })
  }
}

export const updateUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10)

  const { name } = req.body

  try {
    const user = await prisma.user.update({
      where: { id },
      data: {
        name: name ?? undefined
      }
    })

    res.status(200).json(user)
  } catch (error) {
    res.status(404).json({ error: "User not found" })
  }
}

export const deleteUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10)

  try {
    await prisma.user.delete({
      where: { id }
    })

    res.status(200).json({ message: "User deleted successfully" })
  } catch (error) {
    res.status(404).json({ error: "User not found" })
  }
}
