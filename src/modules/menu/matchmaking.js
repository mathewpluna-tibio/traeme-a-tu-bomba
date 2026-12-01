import { ref, set, remove, update, onDisconnect } from "firebase/database";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { rtdb, db } from "../../firebase/config";

export async function unirseACola(modalidad, uid, clase, esInvitado) {
  await remove(ref(rtdb, `notificacionesPartida/${uid}`));

  let elo = 0;
  if (!esInvitado) {
    // RQNF-COM: invitados siempre juegan con Elo congelado en 0 (Cadetes Bomberos)
    const perfilSnap = await getDoc(doc(db, "usuarios", uid));
    if (perfilSnap.exists()) {
      elo = perfilSnap.data()?.estadisticas?.[modalidad]?.elo ?? 0;
    }
  }

  const colaRef = ref(rtdb, `colaEspera/${modalidad}/${uid}`);
  // Si se cierra la pestaña o el navegador, o se pierde la conexión, el
  // servidor de Firebase borra la búsqueda por su cuenta. Así nadie queda
  // "buscando" sin estar en el juego.
  await onDisconnect(colaRef).remove();
  await set(colaRef, {
    elo,
    esInvitado: !!esInvitado,
    clase: clase || "sin_clase",
    timestamp: Date.now(),
  });

  await setDoc(
    doc(db, "preferencias", uid),
    { ultimaModalidad: modalidad, ultimaClase: clase || null },
    { merge: true }
  );


}

export async function salirDeCola(modalidad, uid) {
  const colaRef = ref(rtdb, `colaEspera/${modalidad}/${uid}`);
  await onDisconnect(colaRef).cancel();
  await remove(colaRef);
}

export async function refrescarEnCola(modalidad, uid) {
  await update(ref(rtdb, `colaEspera/${modalidad}/${uid}`), { ultimoPing: Date.now() });
}