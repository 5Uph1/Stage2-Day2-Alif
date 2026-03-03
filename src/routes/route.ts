import express  from "express";
import { getPost, getPosts, updatePost, createPost, deletePost } from "../controllers/post";
import { getUsers, getUser, updateUser, createUser, deleteUser } from "../controllers/user";

export const router = express.Router();

router.get('/posts', getPosts)
router.get('/post/:id', getPost)
router.post('/post/:id', updatePost)
router.post('/post', createPost)
router.post('/post/delete/:id', deletePost)

router.get('/users', getUsers)
router.get('/user/:id', getUser)
router.post('/user/:id', updateUser)
router.post('/user', createUser)
router.post('/user/delete/:id', deleteUser)