function Kartu(props) {
    return (
        <div className="kartu">
            <h3>{props.nama}</h3>
            <p>{props.email}</p>
            <p>{props.kota}</p>
        </div>
    );
}

export default Kartu;