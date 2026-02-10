import { useSelector } from "react-redux"
//
export function PlayerPoints({ player }) {
// On récupère depuis le state Redux le nombre de jeux gagnés par le joueur
  const gamesWon = useSelector(state => state[player].gamesWon)

  return (
    <div>
       
      {player === "player1" ? "Player 1" : "Player 2"} {gamesWon} 
        {gamesWon > 1 ? "jeux gagnés" : "jeu gagné"}
    </div>
  )
}

