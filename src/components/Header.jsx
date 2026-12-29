function Header({ judul, menu, aktif, onPilih }) {
    return (
        <header className="header">
            <h1>{judul}</h1>
            <nav>
                {menu.map((m) => (
                    <button
                    key={m}
                    className={m === aktif ? "aktif" : ""}
                    onClick={() => onPilih(m)}
                >
                    {m}
                    </button>
                ))}
            </nav>
        </header>
    );
}

export default Header;