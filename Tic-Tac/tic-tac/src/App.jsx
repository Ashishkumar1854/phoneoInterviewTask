import "./App.css";
import TicTacToe from "./components/TicTacToe";
import Home from "./components/Home";

function App() {
  return (
    <div className="app-root">
      <main>
        <TicTacToe />
      </main>
      <Home />
    </div>
  );
}

export default App;
