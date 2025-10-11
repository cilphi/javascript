/* Cotizador de paquetes */

// Este archivo contiene 3 ejes: Datos, Operaciones de cálculo y Comunicación.
// Cada eje a su vez incopora procesos:
// 1) Datos: Recolección, Validación, Clasificación
// 2) Operaciones de cálculo: Volumen, Volumen Total, Peso Total, Tarifa, Descuentos, Monto final.
// 3) Comunicación: Recolección, Validación, Tarifa, Descuentos, Monto final, Nueva cotización.

/* Datos del cotizador */

/* Recolección */

document.getElementById('cotizacionForm').addEventListener('submit', function(event) {
    event.preventDefault(); // previene el reinicio de la página al enviar el formulario        
        // Obtención de valores desde input
        const formData = new FormData(this);
        const largo = parseFloat(formData.get('cantidadLargo'));
        const ancho = parseFloat(formData.get('cantidadAncho'));
        const alto = parseFloat(formData.get('cantidadAlto'));
        const peso = parseFloat(formData.get('cantidadPeso'));
        if (validarDatos(largo, ancho, alto, peso)) { // función de validación de datos desde inputs
        rechazoDescuento(largo, ancho, alto, peso); //función de los no elegibles para descuento
    }
});

/* Validación */

function validarDatos(largo, ancho, alto, peso) {
    const resultadosDiv = document.getElementById('cotizacionDiv');
    // Validar que sean números
    if (isNaN(largo) || isNaN(ancho) || isNaN(alto) || isNaN(peso)) {
        comunicarError("Por favor, ingresa valores numéricos en todos los campos.");
        return false;
    }            
    // Validar que sean números positivos        
    if (largo <= 0 || ancho <= 0 || alto <= 0 || peso <= 0) {
        comunicarError("Todos los valores deben ser mayores a cero.");
        return false;
    }            
    // Validar que estén en los rangos razonables para tamaño y peso
    if (largo > 40 || ancho > 40 || alto > 40) {
        comunicarError("Recuerda que las medidas máximas son 40 cms.");
        return false;
    }
    if (peso > 20) {
        comunicarError("Recuerda que el peso máximo es 20kg.");
        return false;
    }
    return true;
}

/* Clasificación */

/* Clasificar Dimensiones */

function clasificarDimension(dim) {
    if (dim > 40) return 'monstruoso';
    if (dim >= 30) return 'grande';
    if (dim >= 20) return 'medio';
    if (dim >= 10) return 'pequeño';
    return 'muy pequeño';
}

/* Clasificar Peso */

function clasificarPeso(p) {
    if (p > 20) return 'inconmensurable';
    if (p >= 10) return 'pesado';
    if (p >= 1) return 'liviano';
    return 'muy liviano';
}

/* Clasificar elegibles para Descuento*/

function rechazoDescuento(largo, ancho, alto, peso) {
    //Clasificar categorías para Dimensión y Peso
    let dimensionMaxima = Math.max(largo, ancho, alto);
    let categoriaDimension = clasificarDimension(dimensionMaxima);
    let categoriaPeso = clasificarPeso(peso);
    // Verificar restricciones de los NO elegibles
    if (categoriaDimension === 'monstruoso' && categoriaPeso === 'inconmensurable') {
        comunicarRechazo(dimensionMaxima, peso);
    return;
    }
    // Procesar cotización normal
    calcularCotizacion(categoriaDimension, categoriaPeso, largo, ancho, alto, peso);
}

/* Operaciones de cálculo */

function calcularCotizacion(categoriaDimensionDescuento, categoriaPesoDescuento, largo, ancho, alto, peso) {
    // Verificar restricciones de los elegibles
    let descuentoDimension = (categoriaDimensionDescuento === 'muy pequeño');
    let descuentoPeso = (categoriaPesoDescuento === 'muy liviano');
    /* Calcular Volumen */
    let volumen = (largo * ancho * alto); // cm³
    /* Calcular Volumen total */
    const capacidad = 3300000; //3300000 cm³
    let volumenTotal = (capacidad / volumen);
    /* Calcular Peso total */
    const carga = 0.001; //1000 kilos de carga soporta el vehículo
    let pesoTotal = (peso * carga);
    /* Calcular Peso Facturable */
    let pesoFacturable = Math.max(pesoTotal, volumenTotal);
    /* Calcular Tarifa */
    let tarifa = (pesoFacturable * 0.0004) + 3.5; // USD$2500 el valor por vehículo lleno, USD$3.5 es el costo fijo.
    /* Calcular Descuentos */
    let descuentoDimensionAplicado = tarifa * 0.05;
    let descuentoPesoAplicado = tarifa * 0.05;
    let totalDescuentos = 0;
    /* Calcular Monto Total */
    let montoTotal = tarifa;
    if (descuentoDimension && descuentoPeso) {
        totalDescuentos = descuentoDimensionAplicado + descuentoPesoAplicado;
        montoTotal = tarifa - totalDescuentos; // Si se cumplen con descuento por Dimensión y Peso 
    } else if (descuentoDimension) {
        totalDescuentos = descuentoDimensionAplicado;
        montoTotal = tarifa - totalDescuentos; // Si se cumple solo con descuento por Dimensión
    } else if (descuentoPeso) {
        totalDescuentos = categoriaDimensionDescuento;
        montoTotal = tarifa - totalDescuentos; // Si se cumple solo con descuento por Peso
    }
    // Mostrar los resultados
    comunicarResultados(largo, ancho, alto, peso, volumen, volumenTotal, pesoTotal, pesoFacturable, tarifa, descuentoDimensionAplicado, descuentoPesoAplicado, totalDescuentos, montoTotal, descuentoDimension, descuentoPeso);
}

/* Comunicación de Resultados al Usuario */

/* Comunicación Cotización exitosa */

function comunicarResultados(largo, ancho, alto, peso,  tarifa, totalDescuentos, montoTotal, descPeso, descDimension, descuentos) {
    const resultadosDiv = document.getElementById('cotizacionDiv');
    // Dimension
    const claseDimension = {
        'grande': 'Grande (≥30cm)',
        'medio': 'Medio (≥20cm)',
        'pequeño': 'Pequeño (≥10cm)',
        'muy pequeño': 'Muy Pequeño (<10cm)'
    };
    // Peso
    const clasePeso = {
        'pesado': 'Pesado (≥10kg)',
        'liviano': 'Liviano (≥1kg)',
        'muy liviano': 'Muy Liviano (<1kg)'
    };
    //Aplicar Descuentos
    let descuentosCotizacion = '';
    if (descDimension || descPeso) {
        descuentosCotizacion =`
        <div class="exito">
            <h6><b>¡Felicidades, aplicamos tus descuentos!</b></h6>
            <p>${descDimension ? '• Descuento por tener un tamaño muy pequeño: 5%' : ''}</p>
            <p>${descPeso ? '• Descuento por tener un peso muy liviano: 5%' : ''}</p>
            <p>• Total descuentos: USD$ ${descuentos.toFixed(2)}</p>
        </div>`;
    }
    /* Comunicar Resultados en el HTML */
    resultadosDiv.innerHTML = `
        <h5>Resumen de la Cotización:</h5>                
        ${descuentosCotizacion}
        <table class="resultado">
            <thead>
                <tr>
                    <th>Medidas</th>
                    <th>Peso</th>
                    <th>Tarifa base</th>
                    <th>Descuentos</th>
                    <th>Total a pagar</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${largo}x${ancho}x${alto} cms</td>
                    <td>${peso}kg</td>
                    <td>USD$ ${tarifa.toFixed(2)}</td>
                    <td>USD$ ${descuentos.toFixed(2)}</td>
                    <td>USD$ ${montoTotal.toFixed(2)}</td>
                </tr>
            </tbody>                
        </table>
        <button id="guardar"> Guardar </button>
        <button id="borrar"> Borrar </button>
        <button id="enviar"> Enviar </button>`;            
    resultadosDiv.classList.add('show');
    resultadosDiv.scrollIntoView({ behavior: 'smooth' });
    /* Crear Array */
    
    /* Trabajando con Librería Sweet Alert */
    /* Guardar Array */
    document.getElementById("guardar")
        .addEventListener("click",()=>{
        Swal.fire({
        title: "¿Te gustaría guardar la cotización realizada?",
        html: `Puedes <b>Guardar</b> hasta 5 cotizaciones`,
        icon: "question",
        iconColor:"#4537AD",
        showCancelButton: true,
        confirmButtonColor: "#41AD37",
        cancelButtonColor: "#9B97B5",
        confirmButtonText: "Guardar y cotizar",
        denyButtonText: "Borrar"
        }).then((result) => {
            if (result.isConfirmed) {
            Swal.fire({
            title: "¡Datos Guardados!",
            text: "Tus cotizaciones realizadas han sido guardadas.",
            icon: "success",
            iconColor:"#41AD37"
            })
            ;
            }
        });
    });
    /* Borrar Array */
    document.getElementById("borrar")
        .addEventListener("click",()=>{
        Swal.fire({
        title: "¿Te gustaría borrar toda la información?",
        html: `Vas a <b>Borrar</b> todo lo cotizado.`,
        icon: "warning",
        iconColor:"#AD4537",
        showCancelButton: true,
        confirmButtonColor: "#AD4537",
        cancelButtonColor: "#9B97B5",
        confirmButtonText: "Borrar",
        }).then((result) => {
            if (result.isConfirmed) {
            Swal.fire({
            title: "¡Datos Borrados!",
            text: "Tus cotizaciones realizadas han sido borradas.",
            icon: "warning",
            iconColor:"#AD4537"
            });
            }
        }); 
    });
    /* Enviar Array */
    document.getElementById("enviar")
        .addEventListener("click", async () => {
        const { value: email } = await Swal.fire({
        title: "¿Te gustaría enviar la cotización realizada?",
        html: `Puedes <b>Enviar</b> lo cotizado hasta ahora`,
        icon: "info",
        iconColor:"#4537AD",
        input: "email",
        inputLabel: "Escribe tu dirección de correo",
        inputValue: "francasal.cm@gmail.com",
        showCancelButton: true,
        confirmButtonColor: "#4537AD",
        cancelButtonColor: "#9B97B5",
        confirmButtonText: "Enviar"
        });if (email) {
        Swal.fire(`Entered email: ${email}`);
        }
    });
}

/* Comunicación Cotización Rechazada */

function comunicarRechazo(dimensionMaxima, peso) {
    const resultadosDiv = document.getElementById('cotizacionDiv');
    //Aplicar Mensaje        
    resultadosDiv.innerHTML = `
        <div class="rechazado">
            <h5>Hubo un problema con tu cotización</h5>
            <p><b>Fue superado el límite de nuestra capacidad</b></p>
            <p>• Dimensión máxima: ${dimensionMaxima}cm muy grande </p>
            <p>• Peso: ${peso}kg (>20kg - inconmensurable)</p>
            <span>Te recomendamos buscar otro proveedor</span>
        </div>`;
    resultadosDiv.classList.add('show');
    resultadosDiv.scrollIntoView({ behavior: 'smooth' });
}

/* Comunicar Error en el HTML */

function comunicarError(mensaje) {
    const resultadosDiv = document.getElementById('cotizacionDiv');
    resultadosDiv.innerHTML = `
        <div class="error">
            ${mensaje}
        </div>`;
    resultadosDiv.classList.add('show');
    resultadosDiv.scrollIntoView({ behavior: 'smooth' });
}



// Limpiar los resultados cuando el usuario modifica un input
            document.querySelectorAll('input[type="number"]').forEach(input => {
            input.addEventListener('input', function borrarDatos() {
            document.getElementById('cotizacionDiv').classList.remove('show');
            });
            });        



/* Transformar Datos */

function transformarDatos (largo, ancho, alto, peso, montoTotal){
    const procesandoDatos = {
                medidas: [{
                    largo: `${largo}`,
                    ancho: `${ancho}`,
                    alto: `${alto}`,
                    peso: `${peso}`,
                    peso: `${montoTotal.toFixed(2)}`
                }]
            };
            // Convertimos el objeto carrito en una cadena JSON y lo almacenamos
            localStorage.setItem('Cotizacion', JSON.stringify(procesandoDatos));

            // Recuperamos la cadena JSON del almacenamiento y la convertimos de nuevo a un objeto JavaScript
            const cotizacionAlmacenada = JSON.parse(localStorage.getItem('Cotizacion'));

            // Ahora podemos acceder y manipular los datos del carrito como un objeto JavaScript
            console.log(`Esta es la información almacenada:`, cotizacionAlmacenada);
            
            console.info(`Estamos procesando la cotización:`);
            console.info(`Medidas: ${largo} x ${ancho} x ${alto} cms`);
            console.info(`Peso: ${peso} kg`);
}


/* Remoción de Nodos */
//elementos que aún no se incorporan al cotizador

//remove():
function removerHide(hide) {
    const elements = document.querySelectorAll(`.${hide}`);
    elements.forEach(element => {
    element.remove();
});
}
removerHide("hide");