const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

app.get("/crypto", async (req, res) => {
  const coins = req.query.coins || "bitcoin,ethereum,solana,cardano";

  const response = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${coins}&vs_currencies=usd`
  );

  const data = await response.json();

  res.json(data);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});