//Datos del cotizador

//Botón
let button = document.getElementById("cotizar");
button.addEventListener ("click", () =>{
    //Prompt Medidas
    let largo = prompt ("Escribe el largo en cms, ejemplo: 21.5");
    console.log("El largo de tu paquete es de " + largo + " cms.")
    let ancho = prompt ("Escribe el ancho en cms, ejemplo: 6.5");
    console.log("El ancho de tu paquete es de " + ancho + " cms.")
    let alto = prompt ("Escribe el alto en cms, ejemplo: 19.5");
    console.log("El alto de tu paquete es de " + alto + " cms.")
    let peso = prompt ("Escribe el peso en kg, ejemplo: 0.25");
    console.log("El peso de tu paquete es de " + peso + " kg.")

    //Variables

    let dimensionMaxima = Math.max(largo, ancho, alto);

    //Si largo, ancho y/o alto son mayores o iguales que que 40
    let monstruoso = (dimensionMaxima >= 40);    
    //Si largo, ancho y/o alto son mayor o igual que 30
    let grande = (dimensionMaxima >= 30 && dimensionMaxima < 40);
    //Si largo, ancho y/o alto son mayor o igual que 20 es un paquete de tamaño medio
    let medio = (dimensionMaxima >= 20 && dimensionMaxima < 30);
    //Si largo, ancho y/o alto son mayor o igual que 10 es un paquete de tamaño pequeño
    let pequeño = (dimensionMaxima >= 10 && dimensionMaxima < 20);
    //Si largo, ancho y/o alto son mayor o igual que 0 obtiene descuento
    let descuentoTamaño = (dimensionMaxima < 10);

    //Condiciones

    // Si es monstruoso el paquete no se puede procesar en nuestra agencia.
    if (monstruoso) {
        console.log("Nuestra agencia no puede procesar el pedido. Lamentamos las molestias.");
    //Si es un paquete de tamaño grande, puede continuar con la cotización.
    } else if (grande) {
        console.log("Su paquete es de tamaño grande, puede continuar con la cotización.");
    //Si es un paquete de tamaño medio, puede continuar con la cotización.
    } else if (medio) {
        console.log("Su paquete es de tamaño medio, puede continuar con la cotización.");
    //Si es un paquete de tamaño pequeño, puede continuar con la cotización.
    } else if (pequeño) {
        console.log("Su paquete es de tamaño pequeño, puede continuar con la cotización.");
    //Si el paquete es menor a pequeño, tienes un 5% de descuento en tu pedido.
    } else {
        console.log("Felicidades tienes un 5% de descuento en tu pedido por ser muy pequeño. Muchas gracias por usar nuestro cotizador.");
    }

    //Variables
    
    let pesoReal = peso;

    
    //Si el peso es mayor o igual a 20kg
    let inconmensurable = (pesoReal >= 20);
    //Si el peso es entre 10 a 20kg, el paquete es pesado
    let pesado = (pesoReal >= 10 && pesoReal < 20);  // 10-20 kg
    //Si el peso es entre 1 a 10kg
    let liviano = (pesoReal >= 1 && pesoReal < 10);
    //Si el peso es menor a 1kg obtiene descuento
    let descuentoPeso = (pesoReal < 1);

    //Condiciones

    //El paquete no se puede procesar en nuestra agencia.
    if (inconmensurable) {
        console.log("Nuestra agencia no puede procesar el pedido. Lamentamos las molestias.");
    //Si el paquete es pesado puede continuar con la cotización
    } else if (pesado) {
        console.log("Su paquete es pesado, puede continuar con la cotización.");
    //Si el paquete es liviano puede continuar con la cotización
    } else if (liviano) {
        console.log("Su paquete es liviano.");
    } else {
        console.log("Felicidades tienes un 5% de descuento en tu pedido por ser muy liviano. Muchas gracias por usar nuestro cotizador.");
    }

    //Operaciones
    let volumen = ((largo) * (ancho) * (alto)) * 0.000001;
    console.log("El volumen de tu paquete es " + volumen + " metros cúbicos.")
    let pesoVolumetrico = (volumen) / 0.000166; //Volumen Peugeot Partner
    console.log("El peso volumétrico es " + pesoVolumetrico + "kg")
    let tarifa = Math.round((Math.max(pesoReal, pesoVolumetrico) * 2500) + 15);
    console.log("La tarifa cotizada es USD$ " + tarifa)
    
    let descuentoPorTamaño = (tarifa * 5) / 100;
    let descuentoPorPeso = (tarifa * 5) / 100;

    //Si la tarifa cotizada se aplica a un producto liviano obtiene un 5% de descuento, si además es un objeto pequeño obtiene un 10%.

    if (descuentoTamaño && descuentoPeso) {
    let aplicarDescuentos = descuentoPorTamaño + descuentoPorPeso;
    console.log("El valor de tus descuentos por tamaño y peso es de USD$ " + aplicarDescuentos);
    let valorActualizado = (tarifa - aplicarDescuentos);
    console.log("El valor final de tu pedido es USD$ " + valorActualizado);
    } else if (!descuentoTamaño && descuentoPeso) {
    let aplicarDescuentoPeso = descuentoPorPeso;
    console.log("El valor de tu descuento por peso es de USD$ " + aplicarDescuentoPeso);
    let valorActualizado = (tarifa - aplicarDescuentoPeso);
    console.log("El valor final de tu pedido es USD$ " + valorActualizado);
    } else if (descuentoTamaño && !descuentoPeso) {
    let aplicarDescuentoTamaño = descuentoPorTamaño;
    console.log("El valor de tu descuento por tamaño es de USD$ " + aplicarDescuentoTamaño);
    let valorActualizado = (tarifa - aplicarDescuentoTamaño);
    console.log("El valor final de tu pedido es USD$ " + valorActualizado);
    } else {
    let valorActualizado = tarifa;
    console.log("El valor final de tu pedido es USD$ " + valorActualizado);
    }
    
});
