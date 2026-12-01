import UserBomb from "../../assets/UserBomb.png";
import { marcoDelPerfil, obtenerBanner, tituloVisible } from "../../data/cosmeticos";
import MarcoPerfil from "../perfil/MarcoPerfil";

const TAM_MARCO = 54;

const formatoVidas = (v) => String(Math.round(Math.max(0, v) * 100) / 100);

const RUTA_CORAZON =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

function SvgCorazon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={RUTA_CORAZON} fill="currentColor" />
    </svg>
  );
}

function Corazones({ vidas = 0 }) {
  return (
    <div className="gp-lives" title={`${formatoVidas(vidas)} ${vidas === 1 ? "vida" : "vidas"}`}>
      {[0, 1, 2].map((i) => {
        const relleno = Math.max(0, Math.min(1, vidas - i));
        return (
          <span key={i} className="gp-heart">
            <SvgCorazon className="gp-heart-svg" />
            <span className="gp-heart-fill" style={{ width: `${relleno * 100}%` }}>
              <SvgCorazon className="gp-heart-svg" />
            </span>
          </span>
        );
      })}
      <span className="gp-lives-num">{formatoVidas(vidas)}</span>
    </div>
  );
}

function PanelJugador({ etiqueta, jugador, alinear = "izq" }) {
  const { perfil, vidas, mostrarVidas = true, extra, enTurno, color } = jugador;
  const marco = marcoDelPerfil(perfil);
  const banner = obtenerBanner(perfil?.bannerActivo);
  const tamFoto = Math.round(TAM_MARCO * (marco.holeRatio || 0.75) * 1.18);
  const nombre = perfil?.username || "Invitado";

  return (
    <div
      className={
        "gp-player" +
        (alinear === "der" ? " gp-player--der" : "") +
        (enTurno ? " gp-player--turno" : "") +
        (color ? ` gp-player--${color}` : "")
      }
    >
      <div
        className="gp-player-banner"
        aria-hidden="true"
        style={{ backgroundImage: `url(${banner.imagen})` }}
      />
      <div className="gp-identity">
        <div className="gp-avatar" style={{ width: TAM_MARCO, height: TAM_MARCO }}>
          <img className="gp-avatar-foto" src={perfil?.fotoPerfil || UserBomb} alt="" style={{ width: tamFoto, height: tamFoto }} />
          <MarcoPerfil className="gp-avatar-marco" marco={marco} />
        </div>
        <div className="gp-identity-text">
          <span className="gp-player-label">{etiqueta}</span>
          <span className="gp-player-name">{nombre}</span>
          {perfil && <span className="gp-title-banner">{tituloVisible(perfil)}</span>}
        </div>
      </div>
      {mostrarVidas && <Corazones vidas={vidas} />}
      {extra}
    </div>
  );
}

export default function HudPartida({ titulo, fase, segundos, centro, yo, rival }) {
  return (
    <header className="gp-hud">
      <PanelJugador etiqueta="Tú" jugador={yo} />
      <div className="gp-round">
        <span className="gp-round-label">{titulo}</span>
        <span className="gp-phase-badge">{fase}</span>
        <div className={"gp-timer" + (segundos != null && segundos <= 3 ? " gp-timer--urgente" : "")}>
          {segundos != null ? segundos : "–"}
        </div>
        {centro}
      </div>
      <PanelJugador etiqueta="Rival" jugador={rival} alinear="der" />
    </header>
  );
}