import { Router } from 'express';
import { create, list, login } from '../controller/userController.js';
import { validateUser } from '../middlewares/validate.js';
import { auth } from '../middlewares/authenticate.js';
const router = Router();

//rotas//
router.post('/create', validateUser, create);
router.get('/list', list);
router.post('/login', login);
router.get('/perfil', auth, (req, res) => {
    res.json(req.user)
}
);

export default router;