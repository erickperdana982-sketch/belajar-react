import "./App.css";
import Kartu from "./Kartu";

function App() {
  const nama = "Erick";

  return (
    <div>
      <h1>Halo, {nama}</h1>
      <Kartu />
      <Kartu />
      <Kartu />
    </div>
  );
}

export default App;