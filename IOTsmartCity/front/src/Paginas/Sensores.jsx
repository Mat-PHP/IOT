import axios from "axios";
import React, { useEffect, useState } from "react";
import estilo from "./sensores.module.css";

export function Sensores() {
    const [temperatura, setTemperatura] = useState("--");
    const [umidade, setUmidade] = useState("--");
    const [listaSensores, setListaSensores] = useState([]);

    // Substitua pelo IP que aparece no seu Django ao iniciar
    const BASE_URL = "http://192.168.0.101:8000"; 

    const carregarDados = async () => {
        const token = localStorage.getItem('access_token');
        const config = token ? { headers: { 'Authorization': `Bearer ${token}` } } : {};

        try {
            // Busca as leituras reais
            const resTemp = await axios.get(`${BASE_URL}/api/temperatura/`, config);
            const resUmi = await axios.get(`${BASE_URL}/api/umidade/`, config);
            
            if (resTemp.data.length > 0) {
                setTemperatura(resTemp.data[resTemp.data.length - 1].valor);
            }
            if (resUmi.data.length > 0) {
                setUmidade(resUmi.data[resUmi.data.length - 1].valor);
            }

            // Busca a lista de dispositivos para a tabela
            const resSensores = await axios.get(`${BASE_URL}/api/sensores/`, config);
            setListaSensores(resSensores.data);
            
        } catch (error) {
            console.error("Erro ao buscar dados:", error);
        }
    };

    useEffect(() => {
        carregarDados();
        const interval = setInterval(carregarDados, 5000); // Atualiza a cada 5s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={estilo["pagina-container"]}>
            <header>
                <h1>Monitoramento SmartCity</h1>
                <p>Dados atualizados em tempo real vindos do ESP32.</p>
            </header>

            {/* CARDS ESTILIZADOS (Igual à sua primeira imagem) */}
            <div className={estilo["cards-container"]}>
                <div className={estilo["card-branco"]}>
                    <h3>Temperatura</h3>
                    <p className={estilo["valor-destaque"]}>{temperatura}°C</p>
                </div>

                <div className={estilo["card-branco"]}>
                    <h3>Umidade</h3>
                    <p className={estilo["valor-destaque"]}>{umidade}%</p>
                </div>
            </div>

            {/* TABELA (Sua tabela original) */}
            <div className={estilo["table-container"]}>
                <table className={estilo["table-ambientes"]}>
                    <thead>
                        <tr>
                            <th>Tipo</th>
                            <th>MAC Address</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listaSensores.map((sensor) => (
                            <tr key={sensor.id}>
                                <td>{sensor.tipo}</td>
                                <td>{sensor.mac_address}</td>
                                <td>{sensor.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}