// Espera a que todo el contenido del documento HTML esté cargado y parseado
// antes de intentar acceder a elementos del DOM.
document.addEventListener('DOMContentLoaded', () => {
    // Selecciona la imagen principal de la galería usando su id.
    const imagenPrincipal = document.querySelector('#imagen-principal');
    // Selecciona todas las miniaturas (thumbnails) de la galería.
    const thumbnails = document.querySelectorAll('.thumbnail');
    // Selecciona el contenedor donde está la imagen principal
    // y donde también se insertará el pie de foto.
    const contenedorImagenPrincipal = document.querySelector('#imagen-principal-container');

    // Función que se ejecuta al hacer click en una miniatura.
    function actualizarGaleria(event) {
        // Obtiene el elemento que disparó el evento (la miniatura clicada).
        const thumb = event.currentTarget;
        // Obtiene la URL de la miniatura clicada.
        const imagenSrc = thumb.src;
        // Obtiene el texto alternativo de la miniatura clicada.
        const imagenAlt = thumb.alt;

        // Actualiza la imagen principal con la nueva URL seleccionada.
        imagenPrincipal.src = imagenSrc;
        // Actualiza el texto alternativo de la imagen principal.
        imagenPrincipal.alt = imagenAlt;

        // Busca si ya existe un pie de foto previo en el DOM.
        const pieDeFotoExistente = document.querySelector('#pie-de-foto');
        // Si existe, lo elimina para evitar duplicados.
        if (pieDeFotoExistente) {
            pieDeFotoExistente.remove();
        }

        // Crea un nuevo elemento <p> para mostrar el pie de foto.
        const pieDeFoto = document.createElement('p');
        // Asigna el id requerido para poder identificarlo en futuras actualizaciones.
        pieDeFoto.id = 'pie-de-foto';
        // Coloca como texto del pie de foto la descripción (alt) de la imagen seleccionada.
        pieDeFoto.textContent = imagenAlt;
        // Inserta el nuevo pie de foto dentro del contenedor de la imagen principal.
        contenedorImagenPrincipal.appendChild(pieDeFoto);
    }

    // Recorre cada miniatura para asignarle comportamiento al hacer clic.
    thumbnails.forEach((thumb) => {
        // Escucha el evento click de cada miniatura y llama a la función definida.
        thumb.addEventListener('click', actualizarGaleria);
    });
});
