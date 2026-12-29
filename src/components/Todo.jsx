import { useState } from "react";

function Todo() {
    const [tugas, setTugas] = useState([
        {id: 1, teks: "Belajar React", selesai: false},
        {id: 2, teks: "Push ke Github", selesai: true},
    ]); 
        const [input, setInput] = useState("")

    function tambah() {
        if (input.trim() === "") {
            return;
        }

        const baru = { id: Date.now(), teks: input.trim(), selesai:false };
        setTugas([...tugas, baru]);
        setInput("");
}

function centang(id) {
    setTugas(
        tugas.map((t) =>
        t.id === id ? { ...t, selesai: !t.selesai} : t
    )
    );
}

function hapus(id) {
    setTugas(tugas.filter((t) => t.id !== id));
  }

  return (
    <div className="todo">
      <h2>To-Do List</h2>

      <input
        type="text"
        placeholder="Tulis tugas baru"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={tambah}>Tambah</button>

      <ul>
        {tugas.map((t) => (
          <li key={t.id}>
            <span
              className={t.selesai ? "selesai" : ""}
              onClick={() => centang(t.id)}
            >
              {t.teks}
            </span>
            <button onClick={() => hapus(t.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;