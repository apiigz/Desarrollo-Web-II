// 1 - crear la funcion
// 2 - dentro de la funcion utilizar el fetch
// 3 - cuando responda el servidor renderizar los datos

async function obtenerDatos(){
    const respuesta = await fetch('./recursos/datos/productos.json')
    const productos = await respuesta.json()
    console.log(productos)
}
// Ejecutamos / invocamos
obtenerDatos()