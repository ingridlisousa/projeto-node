//Express é um framework para Node.js que facilita a criação de aplicações web e APIs. Ele fornece uma série de recursos e funcionalidades que simplificam o desenvolvimento, como roteamento, middleware, manipulação de requisições e respostas, entre outros. Com o Express, os desenvolvedores podem criar servidores web de forma rápida e eficiente, permitindo a construção de aplicações escaláveis e robustas.
const express = require('express');
// Camada de segurança para proteger a API contra vulnerabilidades conhecidas
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

//Banco de dados PostgreSQL (db)
const pool = require('./db');
require('dotenv').config();

const app = express();
// 1. Cabeçalhos de segurança HTTP
app.use(helmet());

// 2. Controle de origem (CORS) - ajuste a porta do React quando criarmos o front
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim());

app.use(
  cors({
    origin(origin, callback) {
      // Permite requisições sem Origin (ex.: Thunder Client, curl) ou origens na lista
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origem não permitida pelo CORS'));
    },
  })
);

// 3. Limite de requisições por IP (ex.: 100 req a cada 15 min)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erro: 'Muitas requisições. Tente novamente em alguns minutos.' },
});

app.use(apiLimiter);

// 4. Parser de JSON com limite de tamanho do corpo (evita payloads gigantes)
app.use(express.json({ limit: '10kb' }));


//Rota dos projetos
const projetosRouter = require('./routes/projetos');
app.use('/projetos', projetosRouter);

// Captura qualquer rota não encontrada
app.use((req, res) => {
  return res.status(404).json({ erro: 'Rota não encontrada.' });
});

// Rota de saúde / conexão com banco
app.get('/', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT NOW()');
    res.json({
      status: 'API Online e conectada ao PostgreSQL!',
      horario_servidor: resultado.rows[0].now,
    });
  } catch (erro) {
    console.error('Erro no GET /:', erro.message); // Log do erro no console do servidor
    res.status(500).json({ erro: 'Erro ao conectar no banco de dados' });
  }
});


//Rota da Api (porta 3000) para o front (porta 5173)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


/*
  app.use(express.json());

  // Primeira rota da API: testa se o banco responde
  app.get('/', async (req, res) => {
    try {
      const resultado = await pool.query('SELECT NOW()');
      res.json({
        status: 'API Online e conectada ao PostgreSQL!',
        horario_servidor: resultado.rows[0].now,
      });
    } catch (erro) {
      console.error(erro);
      res.status(500).json({ erro: 'Erro ao conectar no banco de dados' });
    }
  });


*/