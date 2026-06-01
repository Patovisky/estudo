import {createUser, listUsers, loginUser} from '../services/userServices.js';

export function create(req, res){
    try{
    const {name, email, password} = req.body;
    const user = createUser(name, email, password);
    res.status(201).json(user);
    }catch(error){next(error);}
}

export function list(req, res){
    try{
        const users = listUsers();
        res.json({
            users,
            Total: users.length
        })
    }catch(error){next(error);}
}

export function login(req, res){
    try{
        return loginUser(req, res);
    }catch(error){return res.status(500).json({error: 'Erro ao processar login'})}
}