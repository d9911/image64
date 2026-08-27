[English](README.md) | Español | [Русский](README.ru.md)

# Image64

Una utilidad de navegador para convertir archivos de imagen en URL de datos Base64 y mostrar imágenes decodificadas desde una entrada Base64.

## Dirección web

[image64.d9911.org](https://image64.d9911.org/)

## Funciones

- Lee una imagen seleccionada con `FileReader` y muestra su URL de datos Base64.
- Decodifica una URL de datos de imagen o una entrada Base64 en una vista previa de imagen.
- Informa en la interfaz sobre entradas ausentes o no válidas.
- Ofrece temas claro y oscuro y traducciones de interfaz en inglés, español y ruso.

## Uso

1. Selecciona una imagen y elige **Imagen → Base64** para obtener una URL de datos.
2. Pega una cadena Base64 o una URL de datos de imagen en el segundo campo.
3. Elige **Base64 → Imagen** para mostrar la imagen decodificada.

## Ejecución local

Es un sitio estático. Desde la raíz del repositorio, sirve los archivos con cualquier servidor HTTP estático; por ejemplo:

```bash
python3 -m http.server 8000
```

Después abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
index.html              marcado de la aplicación
src/styles.css          estilos de la interfaz
src/theme.css           estilos de tema
src/script.js           lógica de conversión, vista previa, tema e idioma
src/icons/              iconos de la aplicación
src/manifest.webmanifest manifiesto de aplicación web
```

## Tecnologías

HTML, CSS, JavaScript, FileReader API y Web Storage API.

## Licencia

Los términos de distribución se indican en [LICENSE](LICENSE).

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)).
