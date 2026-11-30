# Rediseño de CrediPartnerPro.com — Sistema de UI fijo

## Objetivo
Aplicar a CrediPartnerPro.com un estilo visual único y fijo (colores, tipografía, superficies, botones y animaciones), tomando como referencia visual credittoworkcom.vercel.app. Los textos se conservan tal cual de CrediPartnerPro.com; no se copia ningún texto de la página modelo.

## 1. Tipografía
- Una sola familia: Inter (400, 500, 600, 700, 800).
- Titulares: negrita/extrabold, mayúsculas en los principales, espaciado compacto.
- Etiquetas pequeñas (eyebrows): mayúsculas, espaciado amplio, seminegrita, tono gris suave.
- Párrafos: regular, interlineado relajado.

## 2. Paleta
- Fondo blanco, texto gris carbón azulado.
- Verde esmeralda de marca para botones, iconos y acentos.
- Azul marino para titulares, controles y acentos secundarios.
- Grises fríos para fondos suaves, bordes y texto secundario.
- Degradado gris pizarra para fondos de sección.
- Crema cálido con borde ámbar para avisos y divulgaciones.

## 3. Superficies y botones
- Tarjetas blancas, borde fino, sombra suave; se elevan un poco al pasar el cursor, con franja superior en degradado verde o azul.
- Botón principal verde con texto blanco, esquinas redondeadas, sombra verde y flecha que se desplaza al pasar el cursor.
- Panel verde en la portada que termina en una onda blanca.
- Halos difuminados decorativos que no bloquean clics.

## 4. Animaciones de entrada
- Portada: el texto sube y aparece en cascada; el video aparece con un leve zoom; etiquetas flotantes aparecen en secuencia y luego flotan.
- Tarjetas de beneficios: aparecen una tras otra al llegar a ellas.
- Secciones (El activo, Proceso, Verificación, Acuerdo, Confianza, CTA final): se revelan al hacer scroll, una sola vez.
- Al cargar: breve desenfoque de pantalla que se disipa en menos de un segundo.
- Confirmación del formulario: icono con pequeño giro.
- Si el usuario prefiere menos movimiento, todo aparece sin desplazamiento y nada flota.

## 5. Estructura de páginas (contenido de CrediPartnerPro.com)
1. Menú fijo
2. Portada con video y estadísticas
3. Tarjetas de beneficios (1 columna en móvil, 3 en escritorio)
4. Sección editorial "el crédito como activo"
5. Proceso de incorporación
6. Verificación y formulario
7. Acuerdo de servicio
8. Confianza y seguridad
9. Llamado final
10. Pie de página
11. Página de agradecimiento con siguiente paso y video instructivo

## 6. Orden de trabajo
1. Definir colores, fuente, sombras y radios en el sistema de estilos.
2. Crear botón principal y el bloque reutilizable de "aparición al hacer scroll".
3. Construir cada sección con los textos de CrediPartnerPro.com.
4. Reproductor de video propio (play/pausa, progreso, volumen, pantalla completa).
5. Página de agradecimiento.
6. Revisión en móvil y escritorio, y de movimiento reducido.

## Detalles técnicos
- Tokens OKLCH en src/styles.css: --primary oklch(0.5467 0.1159 162.49), --navy oklch(0.4032 0.0787 233.2), --foreground oklch(0.3345 0.0089 248.1), --muted, --border, --ghost-number, --silver-slate-start/end, --disclosure/--disclosure-border, --hero-muted, --hero-body, --shadow-lift, --shadow-cta(-hover).
- Inter cargada con <link> en __root.tsx; font-sans/hero/heading → Inter.
- Framer Motion (whileInView, viewport.once, useReducedMotion); componente Reveal (y 32px, 0.7s).
- Rutas: / y /thank-you; componentes en src/components/landing/.

## Pendiente
- Los textos, imágenes y video actuales de CrediPartnerPro.com no están en este proyecto: hay que extraerlos del sitio en vivo o que los proporciones.
