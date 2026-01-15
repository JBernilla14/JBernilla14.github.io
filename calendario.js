// Datos de próximos partidos del Barcelona 2025-2026
const proximosPartidos = [
    {
        id: 1,
        fecha: new Date(Date.UTC(2026, 0, 15, 20, 0)), // 15 enero a las 20:00 UTC (15:00 Perú / 21:00 CET)
        rival: "Racing",
        logoRival: "🟢",
        competicion: "Copa Del Rey",
        jornada: "Matchday 6",
        estadio: "El Sardinero",
        ubicacion: "Santander",
        resultado: null
    },
    {
        id: 2,
        fecha: new Date(2026, 0, 18, 21, 0), // 18 enero
        rival: "Real Sociedad",
        logoRival: "⚪",
        competicion: "La Liga",
        jornada: "Matchday 20",
        estadio: "Estadio Municipal de Anoeta",
        ubicacion: "San Sebastián",
        resultado: null
    },
    {
        id: 3,
        fecha: new Date(2026, 0, 21, 21, 0), // 21 enero
        rival: "Slavia Praga",
        logoRival: "🔴⚪",
        competicion: "UEFA Champions League",
        jornada: "Matchday 7",
        estadio: "Fortuna Arena",
        ubicacion: "Praga",
        resultado: null
    },
    {
        id: 4,
        fecha: new Date(2026, 0, 24, 21, 0), // 24 enero
        rival: "Villarreal",
        logoRival: "🟡",
        competicion: "La Liga",
        jornada: "Matchday 22",
        estadio: "La Cerámica",
        ubicacion: "Villarreal",
        resultado: null
    },
    {
        id: 5,
        fecha: new Date(2026, 1, 7, 20, 30), // 7 febrero
        rival: "Atlético Madrid",
        logoRival: "🔴",
        competicion: "La Liga",
        jornada: "Matchday 23",
        estadio: "Metropolitano",
        ubicacion: "Madrid",
        resultado: null
    }
];

// Obtener próximo partido
function obtenProximoPartido() {
    const ahora = new Date();
    return proximosPartidos.find(partido => partido.fecha > ahora) || proximosPartidos[0];
}

// Actualizar countdown
function actualizarCountdown() {
    const proximoPartido = obtenProximoPartido();
    if (!proximoPartido) return;

    const ahora = new Date();
    const diferencia = proximoPartido.fecha - ahora;

    if (diferencia > 0) {
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

        const elementoDias = document.getElementById('countdown-dias');
        const elementoHoras = document.getElementById('countdown-horas');
        const elementoMinutos = document.getElementById('countdown-minutos');
        const elementoSegundos = document.getElementById('countdown-segundos');

        if (elementoDias) elementoDias.textContent = String(dias).padStart(2, '0');
        if (elementoHoras) elementoHoras.textContent = String(horas).padStart(2, '0');
        if (elementoMinutos) elementoMinutos.textContent = String(minutos).padStart(2, '0');
        if (elementoSegundos) elementoSegundos.textContent = String(segundos).padStart(2, '0');
    }
}

// Inicializar countdown
document.addEventListener('DOMContentLoaded', () => {
    actualizarCountdown();
    setInterval(actualizarCountdown, 1000);
});
