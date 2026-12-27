# Arquitectura de Órbita Cero

## Estructura

```text
index.html
css/
  styles.css       presentación y adaptación de pantalla
js/
  config.js        dimensiones, colores, armas, enemigos y oleadas
  math.js          trayectorias, límites e intersecciones
  game.js          estado de partida, entidades, reglas, dibujo y ciclo de animación
  controls.js      teclado, botones y controles táctiles
docs/
  arquitectura.md  responsabilidades y flujo
README.md
```

## Flujo de ejecución

1. `index.html` carga los módulos clásicos en orden. Se usan scripts clásicos para que la página pueda abrirse localmente sin un servidor de paquetes.
2. `config.js` crea la configuración compartida `OrbitConfig`.
3. `math.js` publica las operaciones reutilizables en `OrbitMath`: trayectoria sinusoidal de enemigos y posición de disparos lineales, parabólicos y elípticos.
4. `game.js` crea el estado, procesa oleadas, colisiones, daño, puntuación, HUD y Canvas. Publica las acciones de partida en `OrbitGame`.
5. `controls.js` conecta teclado y controles táctiles con esas acciones.

## Estado principal

La partida mantiene nave, integridad e invulnerabilidad; oleada y cola de apariciones; enemigos y sus proyectiles; disparos del jugador y sus impactos; efectos, puntuación, temporizadores, pausa y final. Los datos se mantienen en memoria y se reinician al comenzar otra partida.

## Reglas destacadas

- Arma básica: proyectil vertical, daño 1 y disparo continuo.
- Arma parabólica: función cuadrática parametrizada con distancia 260, altura 360, velocidad horizontal 420 y daño 10.
- Arma elíptica: movimiento sobre una elipse con semiejes 120 y 220, velocidad angular 3,4 y daño 20.
- Cuatro oleadas definidas en `config.js`; el Faro tiene 600 de vida y entra en segunda fase al bajar al 50 %.
- Tras recibir daño, la nave obtiene 1,2 s de invulnerabilidad. Entre oleadas recupera hasta 20 puntos.
