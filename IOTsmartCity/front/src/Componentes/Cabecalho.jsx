import { Link, useNavigate } from "react-router-dom";
import estilo from "./Cabecalho.module.css";
import logo from "../assets/logo.png";

export function Cabecalho() {
  const navigate = useNavigate();

  return (
    <header className={estilo.header}>
      {/* Lado esquerdo: Espaço vazio para manter o logo centralizado */}
      <div className={estilo.sideSpace}></div>

      {/* Centro: Logo (agora clicável para voltar à home) */}
      <div className={estilo.center}>
        <Link to="/inicial">
          <img src={logo} alt="Logo SmartCity" className={estilo.logo} />
        </Link>
      </div>

      {/* Direita: Botão de Voltar/Sair */}
      <div className={estilo.right}>
        <button onClick={() => navigate("/")} className={estilo.btnSair}>
          Sair
        </button>
      </div>
    </header>
  );
}