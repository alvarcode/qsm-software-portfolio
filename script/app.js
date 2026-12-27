const datos = [
  { nombre: "Nicaragua", valor: 45, color: "#E69F00" },
  { nombre: "EEUU", valor: 35, color: "#CC79A7" },
  { nombre: "Panamá", valor: 10, color: "#009E73" },
  { nombre: "Turkmenistán", valor: 10, color: "#56B4E9" },
];

const graficoPastel = document.getElementById("graficoPastel");
const graficoLeyenda = document.getElementById("graficoLeyenda");

let acumulado = 0;

const segmentos = datos.map((dato) => {
  const inicio = acumulado;
  acumulado += dato.valor;

  return `${dato.color} ${inicio}% ${acumulado}%`;
});

graficoPastel.style.background = `conic-gradient(${segmentos.join(", ")})`;

graficoLeyenda.innerHTML = datos
  .map(
    (dato) => `
    <div class="leyenda-item">
        <span class="leyenda-color" style="background-color: ${dato.color}"></span>
        <span class="leyenda-nombre">${dato.nombre}</span>
        <span class="leyenda-valor">${dato.valor}%</span>
    </div>
`,
  )
  .join("");
