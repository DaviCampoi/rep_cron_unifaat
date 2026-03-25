import { Router } from 'express';
import JsonHelloController from '../app/Http/Controllers/JsonHelloController.js';

const router = Router();

// rota original
router.get('/', JsonHelloController);

// 🔥 webhook
router.post('/webhook/payment', (req, res) => {
    const { event } = req.body;

    console.log('Evento recebido:', event);

    res.sendStatus(200);
});

export default router;
