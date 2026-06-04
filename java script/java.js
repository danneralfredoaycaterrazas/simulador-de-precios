var formulario = document.getElementById('formulario-precios');
var txtProducto = document.getElementById('producto');
var txtPrecioInicial = document.getElementById('precio-inicial');
var txtPrecioActual = document.getElementById('precio-actual');
var txtCantidad = document.getElementById('cantidad');
var txtSemanas = document.getElementById('semanas');

var tablaCuerpo = document.getElementById('tabla-cuerpo');
var displayAntes = document.getElementById('total-antes');
var displayAhora = document.getElementById('total-ahora');
var displayDiferencia = document.getElementById('total-diferencia');
var displayPorcentajeGlobal = document.getElementById('porcentaje-global');
var alertBox = document.getElementById('alert-message');

formulario.onsubmit = function(evento) {
    evento.preventDefault(); 

    var nombre = txtProducto.value;
    var precioAnterior = parseFloat(txtPrecioInicial.value);
    var precioActual = parseFloat(txtPrecioActual.value);
    var cantidadSemana = parseInt(txtCantidad.value);
    var totalSemanas = parseInt(txtSemanas.value);

    if (precioActual < precioAnterior) {
        alertBox.textContent = "Atención: El precio actual no debería ser menor al anterior.";
        alertBox.className = "alert-error";
        return;
    }
    alertBox.className = "alert-hidden";

    var incrementoUnitario = precioActual - precioAnterior;
    var porcentajeAumento = ((precioActual - precioAnterior) / precioAnterior) * 100;

    var gastoSemanalActual = precioActual * cantidadSemana;
    var gastoTotalAntes = precioAnterior * cantidadSemana * totalSemanas;
    var gastoTotalAhora = precioActual * cantidadSemana * totalSemanas;
    var sobrecostoDiferencia = gastoTotalAhora - gastoTotalAntes;

    tablaCuerpo.innerHTML = ""; 

    var fila = document.createElement('tr');
    fila.innerHTML = "<td><strong>" + nombre + "</strong></td>" +
                     "<td>Bs. " + incrementoUnitario.toFixed(2) + "</td>" +
                     "<td>" + porcentajeAumento.toFixed(1) + "%</td>" +
                     "<td>Bs. " + gastoSemanalActual.toFixed(2) + "</td>" +
                     "<td>Bs. " + gastoTotalAhora.toFixed(2) + "</td>" +
                     "<td class='td-danger'>+Bs. " + sobrecostoDiferencia.toFixed(2) + "</td>";

    tablaCuerpo.appendChild(fila);

    displayAntes.textContent = "Bs. " + gastoTotalAntes.toFixed(2);
    displayAhora.textContent = "Bs. " + gastoTotalAhora.toFixed(2);
    displayDiferencia.textContent = "+Bs. " + sobrecostoDiferencia.toFixed(2);
    displayPorcentajeGlobal.textContent = "Porcentaje de aumento total ponderado: " + porcentajeAumento.toFixed(1) + "%";

    formulario.reset();
};