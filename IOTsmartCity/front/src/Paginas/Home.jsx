import { Link } from "react-router-dom"; // IMPORTANTE
import estilo from "./Home.module.css";

export function Home() {
  return (
    <main className={estilo.intro}>
      <h2 className={estilo.titulo}>Bem-vindo ao SmartCity</h2>
      <p className={estilo.texto}>
        O SmartCity é uma plataforma para monitoramento...
      </p>

            <div className={estilo.gridHighlights}>
        <Link to="/inicial/ambientes" className={estilo.cardLink}>
          <div className={estilo.card}>
            <h3>Ambientes</h3>
            <p>Gerencie laboratórios, salas e áreas monitoradas com dados atualizados.</p>
          </div>
        </Link>
        
        <Link to="/inicial/sensores" className={estilo.cardLink}>
          <div className={estilo.card}>
            <h3>Sensores</h3>
            <p>Acompanhe temperatura, umidade e outros indicadores essenciais.</p>
          </div>
        </Link>

        <Link to="/inicial/historicos" className={estilo.cardLink}>
          <div className={estilo.card}>
            <h3>Histórico</h3>
            <p>Analise tendências e gere insights para tomada de decisão.</p>
          </div>
        </Link>
      </div>
    </main>
  );
}