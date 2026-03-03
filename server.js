import express from "express";

const app = express();
const PORT = 3000;

app.use(express.static("."));

app.get("/proxy", async (req, res) => {
  try {
    const url = req.query.url;
    if (!url || !/^https?:\/\//i.test(url)) {
      return res.status(400).send("Ogiltig URL");
    }

    const r = await fetch(url, {
      headers: { "User-Agent": "DemoProxy/1.0" }
    });

    const text = await r.text();
    res.type("text/plain").send(text);
  } catch {
    res.status(500).send("Kunde inte hämta sidan");
  }
});

app.listen(PORT, () => {
  console.log(`Kör på http://localhost:${PORT}`);
});
