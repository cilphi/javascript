//Datos del cotizador

let button = document.getElementById("cotizar");
button.addEventListener("click", () => {
    // Función auxiliar para validar entrada numérica
    function obtenerNumero(mensaje, unidad = "") {
        let valor;
        do {
            let input = prompt(mensaje);
            if (input === null) return null; // Usuario canceló
            valor = parseFloat(input);
            if (isNaN(valor) || valor <= 0) {
                alert("Por favor ingresa un número válido mayor a 0");
            }
        } while (isNaN(valor) || valor <= 0);
        return valor;
    }
    
    // Obtener datos con validación
    let largo = obtenerNumero("Escribe el largo en cms, ejemplo: 21.5");
    if (largo === null) return; // Usuario canceló
    
    let ancho = obtenerNumero("Escribe el ancho en cms, ejemplo: 6.5");
    if (ancho === null) return;
    
    let alto = obtenerNumero("Escribe el alto en cms, ejemplo: 19.5");
    if (alto === null) return;
    
    let peso = obtenerNumero("Escribe el peso en kg, ejemplo: 0.25");
    if (peso === null) return;
    
    // Mostrar datos ingresados
    console.log(`Dimensiones: ${largo} x ${ancho} x ${alto} cms`);
    console.log(`Peso: ${peso} kg`);
    
    // Calcular categorías de tamaño y peso
    let dimensionMaxima = Math.max(largo, ancho, alto);
    let categoriaSize = calcularCategoriaSize(dimensionMaxima);
    let categoriaPeso = calcularCategoriaPeso(peso);
    
    // Mostrar resultados y calcular tarifa
    mostrarResultados(categoriaSize, categoriaPeso, largo, ancho, alto, peso);
    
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
    
    function mostrarResultados(catSize, catPeso, l, a, al, p) {
        console.log(`Categoría de tamaño: ${catSize}`);
        console.log(`Categoría de peso: ${catPeso}`);
        console.log(""); // Línea en blanco para claridad
        
        //Restricción de tamaño y peso
        if (catSize === 'monstruoso' && catPeso === 'inconmensurable') {
            console.log("Tu pedido no comple con las medidas y peso establecido. ");
            console.log("Lamentablemente no podemos continuar con la cotización. ");
            console.log("Gracias por usar Cotizador");
            
            return; // Nada después de esto se ejecuta
        }
        
        // Si llega aquí, significa que sí se puede procesar el pedido
        console.log("Procedemos con el cálculo de tarifa");
        
        // Determinar descuentos basados en categorías
        let descuentoTamaño = false;
        let descuentoPeso = false;

        // Descuento por tamaño: solo si es muy pequeño (dimensión < 10cm)
        if (catSize === 'muy pequeño') {
            descuentoTamaño = true;
            console.log("Califica para descuento por tamaño pequeño!");
        }
        
        // Descuento por peso: solo si es muy liviano (peso < 1kg)  
        if (catPeso === 'muy liviano') {
            descuentoPeso = true;
            console.log("Califica para descuento por peso liviano!");
        }
        
        console.log(`Debug - descuentoTamaño: ${descuentoTamaño}, descuentoPeso: ${descuentoPeso}`);
        
        // Mostrar información de categorías
        mostrarInfoCategoria(catSize, catPeso, descuentoTamaño, descuentoPeso);
        
        // Calcular volumen y tarifa
        let volumen = (l * a * al) * 0.000001; // cm cúbico a cúbico
        console.log(`Volumen del paquete: ${volumen.toFixed(6)} metros cúbicos`);
        
        let pesoVolumetrico = volumen / 0.000166; // Factor volumétrico típico
        console.log(`Peso volumétrico: ${pesoVolumetrico.toFixed(2)} kg`);
        
        // Usar el mayor entre peso real y peso volumétrico
        let pesoFacturable = Math.max(p, pesoVolumetrico);
        console.log(`Peso facturable (el mayor): ${pesoFacturable.toFixed(2)} kg`);
        
        let tarifa = Math.round((pesoFacturable * 0.25) + 15);
        console.log(`Tarifa base calculada: USD$ ${tarifa}`);
        
        // Aplicar descuentos
        aplicarDescuentos(tarifa, descuentoTamaño, descuentoPeso);
    }
    
    function mostrarInfoCategoria(catSize, catPeso, descTamaño, descPeso) {
        // Información de tamaño
        const mensajesTamaño = {
            'grande': 'Su paquete es de tamaño grande, puede continuar con la cotización.',
            'medio': 'Su paquete es de tamaño medio, puede continuar con la cotización.',
            'pequeño': 'Su paquete es de tamaño pequeño, puede continuar con la cotización.',
            'muy pequeño': 'Su paquete es muy pequeño. ¡Aplica descuento del 5%!'
        };
        
        // Información de peso
        const mensajesPeso = {
            'pesado': 'Su paquete es pesado, puede continuar con la cotización.',
            'liviano': 'Su paquete es liviano, puede continuar con la cotización.',
            'muy liviano': 'Su paquete es muy liviano. ¡Aplica descuento del 5%!'
        };
        
        console.log(` ${mensajesTamaño[catSize]}`);
        console.log(` ${mensajesPeso[catPeso]}`);
        
        if (descTamaño || descPeso) {
            console.log("¡Tienes descuentos disponibles!");
        }
    }
    
    function aplicarDescuentos(tarifa, descuentoTamaño, descuentoPeso) {
        let descuentoPorTamaño = (tarifa * 5) / 100;
        let descuentoPorPeso = (tarifa * 5) / 100;
        
        if (descuentoTamaño && descuentoPeso) {
            let aplicarDescuentos = descuentoPorTamaño + descuentoPorPeso;
            console.log(`Descuentos por tamaño y peso: USD$ ${aplicarDescuentos} (10% total)`);
            let valorFinal = tarifa - aplicarDescuentos;
            console.log(`Valor final: USD$ ${valorFinal}`);
            
        } else if (!descuentoTamaño && descuentoPeso) {
            console.log(`Descuento por peso: USD$ ${descuentoPorPeso} (5%)`);
            let valorFinal = tarifa - descuentoPorPeso;
            console.log(`Valor final: USD$ ${valorFinal}`);
            
        } else if (descuentoTamaño && !descuentoPeso) {
            console.log(`Descuento por tamaño: USD$ ${descuentoPorTamaño} (5%)`);
            let valorFinal = tarifa - descuentoPorTamaño;
            console.log(`Valor final: USD$ ${valorFinal}`);
            
        } else {
            console.log(`Valor final: USD$ ${tarifa} (sin descuentos)`);
        }
    }
});