
const countdown = () => {
    const launchDate = new Date("December 31, 2026 23:59:59").getTime(); // Establece tu fecha de lanzamiento aquí
    const now = new Date().getTime();
    const diff = launchDate - now;

    // Calcula el tiempo restante
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Formatea los números para tener siempre dos dígitos
    const formatNumber = (num) => num < 10 ? '0' + num : num;

    // Actualiza los elementos del DOM
    
    document.getElementById("days").innerHTML = formatNumber(days);
    document.getElementById("hours").innerHTML = formatNumber(hours);
    document.getElementById("minutes").innerHTML = formatNumber(minutes);
    document.getElementById("seconds").innerHTML = formatNumber(seconds);

    

    // Si el tiempo ha terminado, puedes detener el contador o mostrar un mensaje
    if (diff < 0) {
        clearInterval(interval);
        document.querySelector(".countdown-container").innerHTML = "¡LANZADO!";
        document.querySelector(".launching-soon").style.display = "none";
        document.querySelector(".social-icons").style.display = "none";
    }
};

// Llama a la función una vez inmediatamente y luego cada segundo
countdown();
const interval = setInterval(countdown, 1000);
