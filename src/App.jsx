import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Kartu from "./components/Kartu";
import Counter from "./components/Counter";
import Pengguna from "./components/Pengguna";
import Todo from "./components/Todo";

function App() {
  const [halaman, setHalaman] = useState("Beranda");

  const daftarKartu = [
    { id: 1, nama: "Budi", email: "budi@gmail.com", kota: "Medan" },
    { id: 2, nama: "Siti", email: "siti@gmail.com", kota: "Jakarta" },
    { id: 3, nama: "Andi", email: "andi@gmail.com", kota: "Bogor" },
  ];

  return (
    <div>
      <Header
        judul="Belajar React"
        menu={["Beranda", "Pengguna", "Tugas", "Counter", "Tentang"]}
        aktif={halaman}
        onPilih={setHalaman}
      />

      <main className="isi">
        {halaman === "Beranda" && (
          <div>
            <h2>Halo, Erick</h2>
            {daftarKartu.map((k) => (
              <Kartu
                key={k.id}
                nama={k.nama}
                email={k.email}
                kota={k.kota}
              />
            ))}
          </div>
        )}

        {halaman === "Pengguna" && <Pengguna />}
        {halaman === "Tugas" && <Todo />}
        {halaman === "Counter" && <Counter />}

        {halaman === "Tentang" && (
          <div>
            <h2>Tentang Saya</h2>
            <p>Saya Erick Perdana, mahasiswa IT semester 5 di UMSU.</p>
            <p>Saya sedang belajar menjadi fullstack developer.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;