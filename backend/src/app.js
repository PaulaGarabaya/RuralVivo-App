import express from 'express';
import cors from 'cors';


const app = express();

const PORT = process.env.PORT || 3000;

// Leer fichero .env
require('dotenv').config();

// Middlewares
const error404 = require("./middlewares/error404");
// Morgan
const morgan = require("./middlewares/morgan");

// Configuración del logger con Morgan
app.use(morgan(':method :url :status :param[id] - :response-time ms :body'));

// Habilitar recepción de JSON por mi backend
// Parsear el body entrante a JSON
app.use(express.json());

// Habilitar CORS
app.use(cors());

// Ejemplo ruta
app.get('/', (req, res) => {
  res.send('API Backend funcionando');
});

// API
// Rutas habilitadas
app.use("/api/entries", entriesRoutes); // Rutas de entries
app.use("/api/authors", authorsRoutes); // Rutas de authors

app.use(error404); // Manejo de rutas no encontradas

// Iniciar el servidor
app.listen(port, () => {
  console.log(
      `Example app listening on port http://localhost:${port}`,
  );
});module.exports = app; // Exportar la app para usarla en tests