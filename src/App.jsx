import './App.css'
// import Home from './home'
// import App2 from './redux/App2'
// import Formail from './exam/formail'
// function App() {

//   return (
//     <> 
//        {/* <App2/> */}
//       {/* <Formail/> */}
//       {/* <Home/> */}
      
//     </>
//   )
// }

// export default App
import { PlayPauseButton } from "./redux/reduxImmer/PlayPauseButton";
import { Display } from "./redux/reduxImmer/Display";
import { ResetButton } from "./redux/reduxImmer/ResetButton";
import { PointScoredButton } from "./redux/reduxImmer/PointScoredButton";
import { PlayerPoints } from './redux/reduxImmer/PlayerPoints';
import { PlayerScore } from './redux/reduxImmer/PlayerScore';
export default function App() {
return (
<div>
    {/* Affiche le nombre de jeux gagnés par chaque joueur */}
<PlayerPoints player="player1" />
<PlayerPoints player="player2" />
<Display />
     {/* Affiche le score actuel des joueurs */}
<PlayerScore  />
<div className="buttons-row">
<PointScoredButton playerId="player1">Point Joueur
1</PointScoredButton>
<PointScoredButton playerId="player2">Point Joueur
2</PointScoredButton>
</div>
<div className="buttons-row">
<ResetButton />
<PlayPauseButton />
</div>
</div>
);
}