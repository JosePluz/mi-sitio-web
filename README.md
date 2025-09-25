# Corazón Web

Este proyecto es una aplicación web interactiva que muestra un corazón grande en el centro de la pantalla. Al hacer clic en el corazón, este estalla y se divide en ocho partes flotantes. Al hacer clic en una de las partes, se realiza un acercamiento de cámara lento hacia la pieza seleccionada y se muestra una frase en la parte del corazón.

## Estructura del Proyecto

El proyecto tiene la siguiente estructura de archivos:

```
corazon-web
├── public
│   └── index.html          # Estructura básica del documento HTML
├── src
│   ├── App.js              # Punto de entrada de la aplicación
│   ├── components
│   │   ├── Heart.js        # Componente que representa el corazón grande
│   │   └── FloatingPiece.js # Componente que representa las partes flotantes
│   └── styles
│       └── main.css        # Estilos CSS para la aplicación
├── package.json             # Configuración de npm
└── README.md                # Documentación del proyecto
```

## Instalación

Para instalar las dependencias del proyecto, ejecuta el siguiente comando en la raíz del proyecto:

```
npm install
```

## Ejecución

Para iniciar la aplicación, utiliza el siguiente comando:

```
npm start
```

Esto abrirá la aplicación en tu navegador predeterminado.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.