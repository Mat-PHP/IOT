import React, { useEffect, useState } from 'react';
import axios from 'axios'; // Se não tiver axios, use fetch (mando exemplo abaixo)

const Sensores = () => {
    const [temperatura, setTemperatura] = useState("--");
    const [umidade, setUmidade] = useState("--");

    const buscarDados = async () => {
        try {
            // Buscando a Temperatura
            const resTemp = await fetch('http://192.168.0.101:8000/api/temperatura/');
            const dadosTemp = await resTemp.json();
            if (dadosTemp.length > 0) {
                // Pega o último valor da lista (o mais recente do ESP32)
                setTemperatura(dadosTemp[dadosTemp.length - 1].valor);
            }

            // Buscando a Umidade
            const resUmi = await fetch('http://192.168.0.101:8000/api/umidade/');
            const dadosUmi = await resUmi.json();
            if (dadosUmi.length > 0) {
                setUmidade(dadosUmi[dadosUmi.length - 1].valor);
            }
        } catch (error) {
            console.error("Erro ao buscar dados do servidor:", error);
        }
    };

    // Executa a busca assim que a página carrega e a cada 10 segundos
    useEffect(() => {
        buscarDados();
        const intervalo = setInterval(buscarDados, 10000);
        return () => clearInterval(intervalo);
    }, []);

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Monitoramento SmartCity</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                <div className="card">
                    <h3>Temperatura</h3>
                    <p style={{ fontSize: '2rem' }}>{temperatura}°C</p>
                </div>
                <div className="card">
                    <h3>Umidade</h3>
                    <p style={{ fontSize: '2rem' }}>{umidade}%</p>
                </div>
            </div>
        </div>
    );
};

export default Sensores;