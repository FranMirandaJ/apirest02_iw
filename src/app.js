import express from 'express';
import usersRoutes from './routes/users.routes.js';
import dotenv from 'dotenv';

dotenv.config({ path: './src/.env' });

const app = express();

const authenticateApiKeyMiddleware = (req, res, next) => {
    const apiKey = req.headers['x-api-key'] || req.query.api_key;

    if (!apiKey) {
        return res.status(401).json({ message: "API key is missing" });
    }

    if (apiKey !== process.env.API_KEY) {
        return res.status(403).json({ message: "Invalid API key" });
    }

    //req.apiKey = apiKey;

    next();
}

app.use(express.json());

// Endpoint de prueba en la raíz, es el unico que no requiere autenticación por api key
app.get("/", (req, res) => {
    res.status(200).json("API REST - Usuarios");
});

app.use(authenticateApiKeyMiddleware);

app.use("/api/users", usersRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})