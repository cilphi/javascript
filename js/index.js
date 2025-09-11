/* Cotizador de paquetes */
//Datos del cotizador

document.getElementById('cotizacionForm').addEventListener('submit', function(event) {
            event.preventDefault(); // previene el reinicio de la página al enviar el formulario
            
            // obtención de valores desde input
            const formData = new FormData(this);
            const largo = parseFloat(formData.get('cantidadLargo'));
            const ancho = parseFloat(formData.get('cantidadAncho'));
            const alto = parseFloat(formData.get('cantidadAlto'));
            const peso = parseFloat(formData.get('cantidadPeso'));
            
            
            // validar datos
            if (validarDatos(largo, ancho, alto, peso)) {
                procesarCotizacion(largo, ancho, alto, peso);
            }
        });
function validarDatos(largo, ancho, alto, peso) {
            const resultadosDiv = document.getElementById('cotizacionDiv');
            // Verificación de los valores ingresados
            if (isNaN(largo) || isNaN(ancho) || isNaN(alto) || isNaN(peso)) {
                mostrarError("Por favor, ingresa valores numéricos en todos los campos.");
                return false;
            }
            
            // Verificar que los valores sean positivos
            if (largo <= 0 || ancho <= 0 || alto <= 0 || peso <= 0) {
                mostrarError("Todos los valores deben ser mayores a cero.");
                return false;
            }
            
            // Verificar rangos razonables
            if (largo >= 40 || ancho >= 40 || alto >= 40) {
                mostrarError("Recuerda que las medidas máximas son 40 cms.");
                return false;
            }
            
            if (peso >= 20) {
                mostrarError("Recuerda que el peso máximo es 20kg.");
                return false;
            }
            
            return true;
        }
        
function procesarCotizacion(largo, ancho, alto, peso) {
            //Grabando en local storage
            const procesandoInfo = {
                medidas: [
                    {largo: `${largo}`, ancho: `${ancho}`, alto: `${alto}`, peso: `${peso}`}
                ]
            };
            // Convertimos el objeto carrito en una cadena JSON y lo almacenamos
            localStorage.setItem('Info', JSON.stringify(procesandoInfo));

            // Recuperamos la cadena JSON del almacenamiento y la convertimos de nuevo a un objeto JavaScript
            const infoAlmacenado = JSON.parse(localStorage.getItem('Info'));

            // Ahora podemos acceder y manipular los datos del carrito como un objeto JavaScript
            console.log(`Esta es la información almacenada:`, infoAlmacenado);
            
            console.info(`Estamos procesando la cotización:`);
            console.info(`Medidas: ${largo} x ${ancho} x ${alto} cms`);
            console.info(`Peso: ${peso} kg`);
            
            // Calcular categorías
            let dimensionMaxima = Math.max(largo, ancho, alto);
            let categoriaSize = calcularCategoriaSize(dimensionMaxima);
            let categoriaPeso = calcularCategoriaPeso(peso);
            
            console.info(`Categoría de tamaño: ${categoriaSize} (dim máx: ${dimensionMaxima}cm)`);
            console.info(`Categoría de peso: ${categoriaPeso} (${peso}kg)`);
            
            // Verificar restricciones
            if (categoriaSize === 'monstruoso' && categoriaPeso === 'inconmensurable') {
                mostrarRechazo(dimensionMaxima, peso);
                return;
            }
            
            // Procesar cotización normal
            mostrarResultadosCotizacion(categoriaSize, categoriaPeso, largo, ancho, alto, peso, dimensionMaxima);
        }

        function calcularCategoriaSize(dim) {
            if (dim >= 40) return 'monstruoso';
            if (dim >= 30) return 'grande';
            if (dim >= 20) return 'medio';
            if (dim >= 10) return 'pequeño';
            return 'muy pequeño';
        }

        function calcularCategoriaPeso(p) {
            if (p >= 20) return 'inconmensurable';
            if (p >= 10) return 'pesado';
            if (p >= 1) return 'liviano';
            return 'muy liviano';
        }

        function mostrarResultadosCotizacion(catSize, catPeso, largo, ancho, alto, peso, dimensionMaxima) {
            // Determinar descuentos
            let descuentoTamaño = (catSize === 'muy pequeño');
            let descuentoPeso = (catPeso === 'muy liviano');
            
            // Calcular volumen y tarifa
            let volumen = (largo * ancho * alto) * 0.000001; // cm³ a m³
            let pesoVolumetrico = volumen / 0.000166;
            let pesoFacturable = Math.max(peso, pesoVolumetrico);
            let tarifa = Math.round((pesoFacturable * 2500) + 15);
            
            // Calcular descuentos
            let descuentoPorTamaño = (tarifa * 5) / 100;
            let descuentoPorPeso = (tarifa * 5) / 100;
            let totalDescuentos = 0;
            let valorFinal = tarifa;
            
            if (descuentoTamaño && descuentoPeso) {
                totalDescuentos = descuentoPorTamaño + descuentoPorPeso;
                valorFinal = tarifa - totalDescuentos;
            } else if (descuentoTamaño) {
                totalDescuentos = descuentoPorTamaño;
                valorFinal = tarifa - totalDescuentos;
            } else if (descuentoPeso) {
                totalDescuentos = descuentoPorPeso;
                valorFinal = tarifa - totalDescuentos;
            }
            
            // Mostrar los resultados
            mostrarResultadosEnPantalla(catSize, catPeso, dimensionMaxima, peso, volumen, pesoVolumetrico, pesoFacturable, tarifa, totalDescuentos, valorFinal, descuentoTamaño, descuentoPeso);
        }
        function mostrarResultadosEnPantalla(catSize, catPeso, dimMax, peso, volumen, pesoVol, pesoFact, tarifa, descuentos, valorFinal, descTamaño, descPeso) {
            const resultadosDiv = document.getElementById('cotizacionDiv');
            //Columna Tamaño
            const categoriasTamaño = {
                'grande': 'Grande (≥30cm)',
                'medio': 'Medio (≥20cm)',
                'pequeño': 'Pequeño (≥10cm)',
                'muy pequeño': 'Muy Pequeño (<10cm)'
            };
            //Columna Peso
            const categoriasPeso = {
                'pesado': 'Pesado (≥10kg)',
                'liviano': 'Liviano (≥1kg)',
                'muy liviano': 'Muy Liviano (<1kg)'
            };
            //Columna Descuentos
            let descuentosCotizacion = '';
            if (descTamaño || descPeso) {
                descuentosCotizacion = `
                    <div class="exito">
                        <h4>Felicidades, aplicamos tus descuentos</h4>
                        <ul>
                            <li>${descTamaño ? '• Descuento por tamaño pequeño: 5%' : ''}</li>
                            <li>${descPeso ? '• Descuento por peso liviano: 5%' : ''}</li>
                        </ul>
                        <p>Total descuentos: USD$ ${descuentos.toFixed(2)}</p>
                    </div>
                `;
            }
            //Insertar resultado en el HTML
            resultadosDiv.innerHTML = `
                <h5>Resumen de la Cotización</h5>                
                ${descuentosCotizacion}
                <table class="resultado">
                    <thead>
                        <tr>
                            <th>Medidas</th>
                            <th>Peso</th>
                            <th>Volumen</th>
                            <th>Peso volumétrico</th>
                            <th>Peso facturable</th>
                            <th>Tarifa base</th>
                            <th>Total a pagar</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>${dimMax}cm</td>
                            <td>${peso}kg</td>
                            <td>${volumen.toFixed(6)} m³</td>
                            <td>${pesoVol.toFixed(2)} kg</td>
                            <td>${pesoFact.toFixed(2)} kg</td>
                            <td>USD$ ${tarifa}</td>
                            <td>USD$ ${valorFinal.toFixed(2)}</td>
                        </tr>
                    </tbody>                
                </table>
            `;            
            resultadosDiv.classList.add('show');
            resultadosDiv.scrollIntoView({ behavior: 'smooth' });
        }
        //En el caso de ingresar valores errados
        function mostrarRechazo(dimensionMaxima, peso) {
            const resultadosDiv = document.getElementById('cotizacionDiv');
            
            resultadosDiv.innerHTML = `
                <div class="rechazado">
                    <h3>Hubo un problema con tu cotización</h3>
                    <p><b>Fue superado el límite de nuestra capacidad</b></p>
                    <p>• Dimensión máxima: ${dimensionMaxima}cm (≥40cm - monstruoso)</p>
                    <p>• Peso: ${peso}kg (≥20kg - inconmensurable)</p>
                    <span>Te recomendamos buscar otro proveedor</span>
                </div>
            `;
                        resultadosDiv.classList.add('show');
            resultadosDiv.scrollIntoView({ behavior: 'smooth' });
        }

        function mostrarError(mensaje) {
            const resultadosDiv = document.getElementById('cotizacionDiv');
            
            resultadosDiv.innerHTML = `
                <div class="error">
                    ${mensaje}
                </div>
            `;
            
            resultadosDiv.classList.add('show');
            resultadosDiv.scrollIntoView({ behavior: 'smooth' });
        }

        // Limpiar los resultados cuando el usuario modifica un input
        document.querySelectorAll('input[type="number"]').forEach(input => {
            input.addEventListener('input', function() {
                document.getElementById('cotizacionDiv').classList.remove('show');
            });
        });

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