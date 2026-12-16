# Orchid Mixted Store · Contador de dinero

App web instalable (PWA): una sola app para el móvil y la laptop, funciona sin internet y guarda los datos en el dispositivo.

## Archivos
- `index.html`: toda la app (diseño, contador, calculadora, historial y ajustes).
- `manifest.json` y `sw.js`: permiten instalarla y usarla sin conexión.
- `icons/`: logo de Orchid sin fondo e iconos de la app.

## Probar en la PC
```powershell
python -m http.server 8765 --directory D:\AndroidStudio\Clientes_Apps\OrchidContador
```
Abrir http://localhost:8765

## Entregar al cliente
Subir la carpeta a un hosting con HTTPS (por ejemplo GitHub Pages). Luego:
- **Android (Chrome):** abrir el enlace → menú ⋮ → "Instalar app" (o el botón "Instalar la app" en Ajustes).
- **Laptop (Chrome/Edge):** abrir el enlace → icono de instalar en la barra de direcciones.
- Tras la primera carga funciona sin internet.

## Qué trae
- Contador por billetes y monedas (CUP: 1000…1; USD y EUR opcionales), con − / + o escribiendo la cantidad (acepta 10+5).
- Total general convirtiendo monedas con la tasa del día.
- Cuadre de caja: fondo, gastos, transferencias, venta del día y si sobra o falta.
- Calculadora con %, cinta de operaciones, "Traer total" y teclado físico en la laptop.
- Historial: guardar, compartir por WhatsApp, cargar de nuevo, buscar y exportar a Excel (CSV).
- Ajustes: tema gris claro/oscuro/auto, tamaño de letra, separador de miles, monedas y billetes editables,
  fondo por defecto, vibración, PIN de acceso, ocultar el total, copia de seguridad y restaurar.
