import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { contarReq, verificarApiKey } from './middlewares/middleware1.js';
import router from './routes/userRoutes.js';
dotenv.config();

const app = express();
app.use(morgan('dev'));
app.use(express.json());
app.use(contarReq);

// rotas //
app.get('/health', (req, res) =>{
    res.json({status: 'ok', timestamp: new Date().toISOString() });
})
app.use('/usuario', router);
app.get('/admin', verificarApiKey, (req, res) => {
    res.send("Área dos aurudos acessada, aqui nunca se verá betinhas. Bem vindo.")
})
app.get('/', (req, res) => {
    res.send('Olá, você está usando a API de PatoTech!');
});

//404//
app.use((req, res, next) => {
    res.status(404).json({
        error: 'Rota não encontrada',
        path: req.path,
        method: req.method,
        message: `${req.method} ${req.path} não existe`
    });
});

//centralização de erros//
app.use((err, req, res, next)=>{
    console.error(`[${new Date().toISOString()}], err.message`);
    const status = err.status || 500;
    res.status(status).json({
        error: err.message || 'Erro interno do servidor'
    });
});

//servidor//
const PORT = process.env.PORT || 6767;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}\nData: ${new Date().toLocaleString()}`);
})