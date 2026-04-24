import React, { useEffect, useState } from 'react';
import axios from 'axios';
import estilo from './Home.module.css'; 

export function Home() {
    const [temp, setTemp] = useState("--");
    const [umi, setUmi] = useState("--");

    // IP do seu computador na rede local
    const API_URL = "http://192.168.0.101:8000/api/historico/ultimo_valor/";

    const buscarLeituras = async () => {
        try {
            // Sensor 25 = Temperatura | Sensor 26 = Umidade
            const resT = await axios.get(`${API_URL}?sensor=25`);
            if (resT.data.valor) setTemp(resT.data.valor);

            const resU = await axios.get(`${API_URL}?sensor=26`);
            if (resU.data.valor) setUmi(resU.data.valor);
        } catch (error) {
            console.error("Erro ao buscar dados do Django:", error);
        }
    };

    useEffect(() => {
        buscarLeituras();
        const i = setInterval(buscarLeituras, 5000); 
        return () => clearInterval(i);
    }, []);

    return (
        <div className={estilo.container}>
            <header>
                <h1>Bem-vindo ao SmartCity</h1>
                <p>Monitoramento em tempo real dos seus sensores.</p>
            </header>

            <main className={estilo.cardsGrid}>
                <div className={estilo.card}>
                    <h3>Ambientes</h3>
                    <p>Gerencie áreas monitoradas.</p>
                </div>

                {/* CARD SENSORES - Onde os dados aparecem */}
                <div className={`${estilo.card} ${estilo.ativo}`}>
                    <h3>Sensores</h3>
                    <p>
                        Temperatura: <strong>{temp}°C</strong> | 
                        Umidade: <strong>{umi}%</strong>
                    </p>
                    <span className={estilo.status}>Conectado ao ESP32</span>
                </div>

                <div className={estilo.card}>
                    <h3>Histórico</h3>
                    <p>Veja os dados antigos.</p>
                </div>
            </main>
        </div>
    );
}