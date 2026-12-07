import { User } from "../model/user.model.js"

export const userService = {
    async getAll(){
        return await User.findAll({
            attributes:['id','name','email']
        })
    },
    async getById(id){
        return await User.findByPk(id)
    }
}

