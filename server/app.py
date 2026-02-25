from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from nba_api.live.nba.endpoints import scoreboard

app = FastAPI()

# En dev: autorise Vite
app.add_middleware(
    CORSMiddleware,
allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://192.168.1.15:5173",
],

@app.get("/api/scores")
def get_scores():
    sb = scoreboard.ScoreBoard()
    data = sb.get_dict() or {}
    games = (data.get("scoreboard") or {}).get("games", []) or []

    # On renvoie un format simple pour ton front
    out = []
    for g in games:
        home = g.get("homeTeam", {}) or {}
        away = g.get("awayTeam", {}) or {}

        out.append({
            "homeTeam": home.get("teamTricode"),
            "awayTeam": away.get("teamTricode"),
            "homeScore": home.get("score"),
            "awayScore": away.get("score"),
            "homeTeamId": home.get("teamId"),
            "awayTeamId": away.get("teamId"),
            "gameStatus": g.get("gameStatusText") or "",
        })

    return {"games": out}

@app.get("/api/transferts")
def get_transferts():
    # nba_api live ne donne pas un flux "transferts" simple.
    # Mets tes transferts ici (ou remplace plus tard par une autre source).
    return {
        "transferts": [
            {"text": "Aucun transfert en cours"},
        ]
    }
@app.get("/api/actus")
def get_actus():
    # Placeholder: tu mettras des vraies actus plus tard
    return {
        "actus": [
            {"title": "Bienvenue", "text": "Page actus en 
construction"},
        ]
    }

@app.get("/api/live-scores")
def get_live_scores():
    # Alias pour ton front (certains composants appellent 
/api/live-scores)
    return get_scores()
@app.get("/api/actus")
def get_actus():
    return {
        "actus": [
            {"title": "Bienvenue", "text": "Ton endpoint 
/api/actus fonctionne ✅"},
            {"title": "Info", "text": "Remplace ces actus par tes 
vraies données plus tard."},
        ]
    }

