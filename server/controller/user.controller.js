import { userService } from "../service/user.service.js";


export const userController = {
  async getAll(req, res, next) {
    try {
      const users = await userService.getAll();
        console.log(users)
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const user = await userService.getById(req.params.id);

      if (!user) {
        return res.status(404).json({
          message: 'Пользователь не найден',
        });
      }

      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },
};