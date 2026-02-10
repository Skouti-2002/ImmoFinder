import { createStore } from "redux";
import { produce } from "immer"
// state
const initialState = {
//Informations du joueur 1 et du  joueur 2
player1: { points: 0, gamesWon: 0 },
player2: { points: 0, gamesWon: 0 },
advantage: null,
winner: null,
playing: true,
//Historique des joueurs gagnants
history: [] 
};

// actions creators
export const playPause = () => ({ type: "playPause" })
export const restartGame = () => ({ type: "restart" })
export const pointScored = (player) => ({
  type: "pointScored",
  payload: { player },
})
//En utilisant la bibliothèque Immer, ce reducer permet d’améliorer 
// la gestion du state en modifiant directement une copie du state 
// pour gérer le score d’un jeu de tennis.
 const reducer = produce((draft, action) => {

  switch (action.type) {
    // Cette action remet le jeu à l’état initial
    case "restart":
      return initialState
    // Mettre le jeu en pause ou reprendre 
    // Si le jeu n’est pas terminé, on change l’état playing
    case "playPause":
      if (!draft.winner) {
        draft.playing = !draft.playing
      }
      break
    // Ajouter un point à un joueur 
    // Cette action gère le score, l’avantage et le gagnant
    case "pointScored": {
        const player = action.payload.player
        const other = player === "player1" ? "player2" : "player1"

        if (draft.winner || !draft.playing) break

        const score = draft[player].points

        if (score <= 15) {
            draft[player].points += 15
            break
        }

        if (score === 30) {
            draft[player].points = 40
            break
        }

        if (score === 40) {
            if (draft[other].points !== 40) {
            draft.winner = player
            draft[player].gamesWon += 1
            draft.history.push(player)
            break
            }

            if (draft.advantage === player) {
            draft.winner = player
            draft[player].gamesWon += 1
            draft.history.push(player)
            break
            }

            if (draft.advantage === null) {
            draft.advantage = player
            break
            }

            draft.advantage = null
        }
        break
        }


    default:
      break
}

}, initialState)
export default reducer
export const store = createStore(reducer)
// actions creators
// export const playPause = () => ({ type: "playPause" });
// export const restartGame = () => ({ type: "restart" });
// export const pointScored = (player) => ({
// type: "pointScored",
// payload: { player: player },
// });
// function reducer(state = initialState, action) {
// if (action.type === "restart") {
// return initialState;
// }if (action.type === "playPause") {
// if (state.winner) {
// return state;
// }
// return {
// ...state,
// playing: !state.playing,
// };
// }
// if (action.type === "pointScored") {
// const player = action.payload.player;
// const otherPlayer = player === "player1" ? "player2" :
// "player1";
// if (state.winner) {
// // On ne peut pas marquer de point si le set est terminé
// return state;
// }
// if (state.playing === false) {
// // On ne peut pas marquer de point si le set est en pause
// return state;
// }
// const currentPlayerScore = state[player];
// if (currentPlayerScore <= 15) {
// // 0 ou 15 => on ajoute 15
// return { ...state, [player]: currentPlayerScore + 15 };
// }
// if (currentPlayerScore === 30) {
// return { ...state, [player]: 40 };
// }
// if (currentPlayerScore === 40) {
// if (state[otherPlayer] !== 40) {
// // Le joueur à gagné
// return { ...state, winner: player };
// }
// if (state.advantage === player) {
// // Le joueur à gagné
// return { ...state, winner: player };
// }
// if (state.advantage === null) {
// // Le joueur a maintenant l'avantage
// return { ...state, advantage: player };
// }
// // L'autre joueur a perdu l'avantage
// return { ...state, advantage: null };
// }
// }
// return state;
// }
// export const store = createStore(reducer);