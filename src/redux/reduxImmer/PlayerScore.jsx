import { useSelector } from "react-redux"
//Ce composant affiche les points des deux joueurs
//Quand les deux joueurs ont 40 points, il affiche 
// l’avantage du joueur concerné
export function PlayerScore() {
  const p1 = useSelector(state => state.player1.points)
  const p2 = useSelector(state => state.player2.points)
  const advantage = useSelector(state => state.advantage)

  if (p1 === 40 && p2 === 40 && advantage) {
    return <div>
                Player 1 {advantage === "player1" ? `avantage - ${p1}` : p1} <br />  
                Player 2 {advantage === "player2" ? `avantage - ${p2}` : p2}     
           </div>
  }
}
