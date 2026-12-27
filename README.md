# Órbita Cero: Última Señal

Este repositorio contiene la adaptación a HTML, CSS y JavaScript del juego arcade de escritorio desarrollado originalmente en Python con Pygame para MATE1133 – Cálculo Básico. Conserva sus controles, cuatro oleadas, tres armas con trayectorias matemáticas, colisiones, enemigos que disparan, sistema de vida y combate contra El Faro.

## Ejecutar

Abre `index.html` en Chrome o Edge. También puedes servir la carpeta con Live Server. No requiere paquetes, base de datos ni servicios externos.

## Controles

| Tecla | Acción |
|---|---|
| ↑ ↓ ← → | Mover la nave |
| Espacio | Disparar |
| 1 / 2 / 3 | Seleccionar arma básica, parabólica o elíptica |
| P | Pausar / continuar |
| M | Activar / silenciar sonido |
| Esc | Volver al menú |
| Enter | Iniciar o reiniciar |

En pantallas táctiles aparecen botones para mover, disparar y seleccionar las armas.

## Arquitectura

- `index.html`: menú, tablero de juego, HUD y controles.
- `css/styles.css`: diseño visual y adaptación a escritorio y celular.
- `js/config.js`: parámetros, armas, enemigos y secuencias de oleadas.
- `js/math.js`: trayectorias, límites e intersecciones.
- `js/game.js`: estado, reglas, renderizado y ciclo de animación.
- `js/controls.js`: teclado y controles táctiles.
- `docs/arquitectura.md`: modelo y responsabilidades de los componentes.

## Mecánicas

- Arma básica: 1 de daño, sin recarga. Parabólica: 10 de daño y recarga de 0,6 s. Elíptica: 20 de daño y recarga de 1,6 s.
- Integridad inicial de 60, invulnerabilidad temporal tras daño y recuperación de hasta 20 puntos entre fases.
- Cuatro oleadas; el jefe El Faro tiene 600 puntos de vida y acelera sus ataques al bajar al 50 %.
- Marcador, efectos, pausa y sonido sintetizado con control para silenciarlo.

Proyecto de la Evaluación Integrada de Desempeño N.º 1 para MATE1133 – Cálculo Básico, Universidad Católica de Temuco. La versión original de escritorio no se modifica.
