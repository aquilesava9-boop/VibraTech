// WebSocket
const ws = new WebSocket("ws://localhost:3000/ws");
const wsStatus = document.getElementById("ws-status");
const alertCard = document.getElementById("alert-card");
const alertStatus = document.getElementById("alert-status");

// Status conexão
ws.onopen = () => {
    wsStatus.textContent = "Conectado";
    wsStatus.classList.remove("disconnected");
    wsStatus.classList.add("connected");
};
ws.onclose = () => {
    wsStatus.textContent = "Desconectado";
    wsStatus.classList.remove("connected");
    wsStatus.classList.add("disconnected");
};

// Alerta humano
ws.onmessage = (event) => {
    const json = JSON.parse(event.data);
    if (json.alarme === "positivo" && json.tipo === "humano") {
        alertCard.classList.add("active");
        alertStatus.textContent = "⚠️ Humano Detectado!";
        setTimeout(() => {
            alertCard.classList.remove("active");
            alertStatus.textContent = "Nenhum alerta";
        }, 20000);
    }
};

// Mocks para gráfico, histórico e mapa
function initMocks() {
    const historyDiv = document.getElementById("alert-history");
    historyDiv.innerHTML = `
        <div class="history-item"><strong>01/01/2025 12:00</strong><br>Tipo: humano<br>Local: -3.68712, -40.35087<hr></div>
        <div class="history-item"><strong>01/01/2025 12:05</strong><br>Tipo: animal<br>Local: -3.68690, -40.35080<hr></div>
    `;

    const ctx = document.getElementById("alertChart");
    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["12:00","12:05","12:10","12:15"],
            datasets: [{ label:"Alertas Detectados", data:[1,0,0,1], borderWidth:2 }]
        },
        options: { responsive:true, maintainAspectRatio:false }
    });

    let map = L.map("map").setView([-3.687, -40.35], 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(map);
    L.marker([-3.687, -40.35]).addTo(map);
}
initMocks();
