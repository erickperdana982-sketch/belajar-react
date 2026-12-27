import { useState, useEffect } from "react";

function Pengguna() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("Memuat...");
  const [kata, setKata] = useState("");

  const hasilCari = data.filter((u) =>
    u.name.toLowerCase().includes(kata.toLowerCase())
  );

  useEffect(() => {
    async function ambilData() {
      try {
        const respons = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!respons.ok) {
          throw new Error("Status " + respons.status);
        }

        const hasil = await respons.json();
        setData(hasil);
        setStatus("");
      } catch (error) {
        setStatus("Gagal memuat data.");
      }
    }

    ambilData();
  }, []);

  return (
    <div>
      <h2>Daftar Pengguna</h2>
      <p>{status}</p>

      <input
        type="text"
        placeholder="Cari nama..."
        value={kata}
        onChange={(e) => setKata(e.target.value)}
      />

      <div className="grid">
        {hasilCari.map((u) => (
          <div className="kartu" key={u.id}>
            <h3>{u.name}</h3>
            <p>{u.email}</p>
            <p>Kota: {u.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pengguna;