import "./App.css";
import Kartu from "./Kartu";
import Tombol from "./Tombol";
import Counter from "./Counter";
import Todo from "./Todo";


function App() {
  const nama = "Erick";

  return (
    <div>
      <h1>Halo, {nama}</h1>
      <Kartu nama="Budi" email="budi@gmail.com" kota="Medan"/>
      <Kartu nama="Siti" email="siti@gmail.com" kota="Jakarta"/>
      <Kartu nama="Andi" email="andi@gmail.com" kota="Bogor"/>

      <Tombol teks="Simpan" />
      <Tombol teks="Hapus" />
      <Counter />
      <Counter />
      <Todo />
    </div>
  );
}

export default App;