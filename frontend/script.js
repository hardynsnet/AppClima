const btnBuscar = document.getElementById("btnBuscar");
const inputCiudad = document.getElementById("inputCiudad");

btnBuscar.addEventListener("click", buscarClima);

async function buscarClima () {
    const ciudad = inputCiudad.value.trim();
    if(!ciudad) return
        fetch(`http://localhost:5000/clima?ciudad=${ciudad}`)
        .then(response => response.json())
        .then(data  => {
            if (data.error) {
                document.getElementById("resultado").classList.add("hidden")
                document.getElementById("error").classList.remove("hidden")
                return;
            }
            document.getElementById("error").classList.add("hidden")
            document.getElementById("resultado").classList.remove("hidden")
            mostrarDatos(data)
        });
}

function mostrarDatos(datos) {
    document.getElementById("nombreCiudad").textContent = datos.ciudad;
    document.getElementById("pais").textContent = datos.pais;
    document.getElementById("descripcion").textContent = datos.descripcion;
    document.getElementById("temperatura").textContent = `${datos.temperatura}°C`;
    document.getElementById("sensacion").textContent = `${datos.sensacion}°C`;
    document.getElementById("humedad").textContent = `${datos.humedad}%`;
    document.getElementById("icono").src = `https://openweathermap.org/img/wn/${datos.icono}@2x.png`;
}