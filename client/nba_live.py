from nba_api.live.nba.endpoints import scoreboard
import json

def get_scores():
    sb = scoreboard.ScoreBoard()
    data = sb.get_dict()
    games = data.get("scoreboard", {}).get("games", [])

    results = []

    for g in games:
        results.append({
            "homeTeam": g["homeTeam"]["teamTricode"],
            "awayTeam": g["awayTeam"]["teamTricode"],
            "homeScore": g["homeTeam"]["score"],
            "awayScore": g["awayTeam"]["score"]
        })

    return results

if __name__ == "__main__":
    print(json.dumps(get_scores()))
