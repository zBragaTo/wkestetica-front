import { useEffect, useState } from "react";
import styles from "./App.module.css";

function App() {
    const [status, setStatus] = useState("Verificando...");
    const API_URL = import.meta.env.VITE_API_URL;

    console.log("API_URL carregada do .env:", API_URL);

    useEffect(() => {
        fetch(`${API_URL}/api/health`)
            .then((res) => res.text())
            .then(() => {
                setStatus("Backend Online");
            })
            .catch(() => {
                setStatus("Backend Offline");
            });
    }, [API_URL]);

    return (
        <div className={styles.container}>
            <h1>Clínica Vida Saudável</h1>
            <p>Sistema de Agendamento Online</p>

            <div className={styles.card}>
                <h3>Status da API:</h3>
                <p>{status}</p>
            </div>

            <button className={styles.button}>Agendar Consulta</button>
        </div>
    );
}


export default App;
