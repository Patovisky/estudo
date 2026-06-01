import jwt from 'jsonwebtoken';

export function auth(req, res, next){

 const authHeader = req.headers?.['authorization'];
 const token = authHeader && authHeader.split(' ')[1];
    if(!token){
        return res.status(401).json({error: 'Token não fornecido'});
    }try{
        const payload = jwt.verify(token, process.env.SECRET);
        req.user = payload;
        next();

    }catch(error){return res.status(403).json({error: "token inválido"})}
}