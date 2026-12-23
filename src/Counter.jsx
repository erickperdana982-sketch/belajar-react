import { useState } from "react";

function Counter() {
    const [jumlah, setJumlah] = useState(10);

    return (
        <div>
            <p>Jumlah: {jumlah}</p>
            <button onClick={() => setJumlah(jumlah + 1)}>Tambah</button>
            <button onClick={() => setJumlah(jumlah + 5)}>Tambah 5</button>
            <button onClick={() => setJumlah(jumlah - 1)}>Kurang</button>
            <button onClick={() => setJumlah(0)}>Reset</button>
        </div>
    );
}

export default Counter;