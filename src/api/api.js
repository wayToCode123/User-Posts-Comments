import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com"
})

export const getUsers = (options) => {
  return api.get("/users", options)
        .then(res => res.data)
}

export const getPosts = (options) => {
  return api.get("/posts", options)
        .then(res => res.data)
}

export const getPost = (postId, options) => {
  return api.get(`/posts/${postId}`, options)
        .then(res => res.data)
}

export const getTodos = (options) => {
  return api.get("/todos", options)
        .then(res => res.data)
}

export const getUser = (userId, options) => {
  return api.get(`/users/${userId}`, options)
        .then(res => res.data)
}

export const getComments = (postId, options) => {
  return api.get(`/posts/${postId}/comments`, options)
        .then(res => res.data)
}