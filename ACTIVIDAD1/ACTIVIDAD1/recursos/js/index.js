// 1. Crear la función
// 2. Utilizar el fetch() dentro de la función
// 3. Cuando responda el servidor renderizar los datos

async function obtenerDatos(){
    const respuesta = await fetch('./recursos/datos/productos.json')
    const datos = await respuesta.json();
    console.log(datos)
}

obtenerDatos();
// ASYNC y AWAIT, aprendete eso

// Cómo se compone un .JSON aprende

//TAREA: Terminar todo (https://docs.google.com/document/d/1FPvwlcuCJo6nrO3bY25aqFkKr9CqKzqnUuUKhe1imks/edit?pli=1&tab=t.0)