let cont = 0;

export function contarReq(req, res, next){
    cont++;
    console.log(`Total: ${cont} requisições.`);
    next();
}
export function verificarApiKey(req, res, next){
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== process.env.API_KEY){
        return res.status(403).json({error: 'Chave inválida lilbro'});
    }
    next();
}