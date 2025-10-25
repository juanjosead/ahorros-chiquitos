// Importar módulos de Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Configuración de tu Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDlpXg_xMAMPu-b1p3J6sPnJ5DCijeZOwA",
  authDomain: "ahorro-chiquitos.firebaseapp.com",
  databaseURL: "https://ahorro-chiquitos-default-rtdb.firebaseio.com",
  projectId: "ahorro-chiquitos",
  storageBucket: "ahorro-chiquitos.firebasestorage.app",
  messagingSenderId: "178762394439",
  appId: "1:178762394439:web:5728541764eb2706bfba62",
  measurementId: "G-T1MX0K87YP"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Función para guardar aportes o gastos
function guardarTransaccion(persona, monto, tipo) {
  const referencia = ref(db, 'transacciones');
  push(referencia, {
    persona,
    monto: Number(monto),
    tipo, // "aporte" o "gasto"
    fecha: new Date().toLocaleString()
  });
}

// Función para mostrar en pantalla
function mostrarTransacciones() {
  const referencia = ref(db, 'transacciones');
  onValue(referencia, (snapshot) => {
    const datos = snapshot.val();
    const lista = document.getElementById('lista-transacciones');
    let total = 0;
    let totalChiquito = 0;
    let totalChiquita = 0;

    lista.innerHTML = '';

    if (datos) {
      Object.values(datos).forEach(t => {
        const li = document.createElement('li');
        li.textContent = `${t.persona} ${t.tipo === "aporte" ? "aportó" : "gastó"} S/ ${t.monto} (${t.fecha})`;

        if (t.tipo === "gasto") {
          li.classList.add('gasto');
          total -= t.monto;
          if (t.persona === 'Chiquito') totalChiquito -= t.monto;
          if (t.persona === 'Chiquita') totalChiquita -= t.monto;
        } else {
          total += t.monto;
          if (t.persona === 'Chiquito') totalChiquito += t.monto;
          if (t.persona === 'Chiquita') totalChiquita += t.monto;
        }

        lista.prepend(li);
      });
    }

    document.getElementById('total').textContent = `Total Ahorro: S/ ${total}`;
    document.getElementById('resumen').textContent =
      `Chiquito: S/ ${totalChiquito} | Chiquita: S/ ${totalChiquita}`;
  });
}

// Eventos de botones
document.getElementById('btn-aporte').addEventListener('click', () => {
  const persona = document.getElementById('persona').value;
  const monto = document.getElementById('monto').value;
  if (persona && monto) {
    guardarTransaccion(persona, monto, "aporte");
    document.getElementById('monto').value = '';
  }
});

document.getElementById('btn-gasto').addEventListener('click', () => {
  const persona = document.getElementById('persona').value;
  const monto = document.getElementById('monto').value;
  if (persona && monto) {
    guardarTransaccion(persona, monto, "gasto");
    document.getElementById('monto').value = '';
  }
});

// Cargar datos en tiempo real
mostrarTransacciones();
