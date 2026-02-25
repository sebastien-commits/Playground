const { exec } = require("child_process");
app.get("/api/scores", (req, res) => {
  exec("python3 nba_live.py", (error, stdout, stderr) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ error: "NBA API error" });
    }

    try {
      const data = JSON.parse(stdout);
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: "Parse error" });
    }
  });
});

