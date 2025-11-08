import Express from "express"

const api=Express()

api.use(Express.json())

api.get("/", (req,res)=>res.status(200).send("Hola mundo"))

export default api