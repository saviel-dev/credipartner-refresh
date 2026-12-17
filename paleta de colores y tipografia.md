# Paleta de Colores y Tipografía — Credit Partner Pro

Referencia rápida de tokens permitidos para la aplicación web.

---

## Colores Permitidos

### Marca
| Token | HEX | Uso |
| --- | --- | --- |
| `primary` | `#0D855C` | Botones CTA, acentos, estados activos y progreso |
| `navy` | `#0B4F6C` | Títulos, navegación, botones secundarios y bloques oscuros |
| `on-brand` | `#FFFFFF` | Texto e iconos sobre `primary` o `navy` |

### Superficies y Bordes
| Token | HEX | Uso |
| --- | --- | --- |
| `background` | `#FFFFFF` | Fondo principal, tarjetas y formularios |
| `muted` | `#EFF2F6` | Fondos secundarios, alternancia de secciones y footer |
| `surface-subtle` | `#F8FAFC` | Paneles laterales y fondos claros |
| `border` | `#D9DFE4` | Bordes de inputs, tarjetas y divisores |

### Textos
| Token | HEX | Uso |
| --- | --- | --- |
| `foreground` | `#33373B` | Texto principal |
| `body-secondary` | `#4B5563` | Subtítulos y párrafos destacados |
| `muted-foreground` | `#67737C` | Labels secundarios, ayudas y textos legales |

### Estados y Avisos
| Token | HEX | Uso |
| --- | --- | --- |
| `disclosure-bg` | `#FFFBEB` | Fondo de avisos legales / advertencias |
| `disclosure-border` | `#D97706` | Borde y acento de avisos legales |
| `destructive` | `#E7000B` | Errores de validación y alertas críticas |

### Degradado de Marca (opcional)
- **Barra superior / acento:** `linear-gradient(90deg, #0B4F6C, #0D855C)`

---

## Tipografía Permitida

- **Familia única:** **`Inter`** *(fallback: `Arial, sans-serif`)*
- **Google Fonts:** `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap`
- **Monospace del sistema:** solo para códigos, IDs y contadores (`01`, `CPP-XXXX`).

### Pesos y Escala
| Rol | Peso | Tamaño base | Color |
| --- | --- | --- | --- |
| **H1 (Hero)** | `800` | `32px – 40px` | `#0B4F6C` |
| **H2 (Sección)** | `800` | `24px – 30px` | `#0B4F6C` |
| **H3 (Tarjeta / Subtítulo)** | `700 – 800` | `18px – 20px` | `#0B4F6C` |
| **Cuerpo** | `400 – 500` | `14px – 16px` | `#33373B` |
| **Botones / CTAs** | `700 – 800` (uppercase) | `12px – 14px` | `#FFFFFF` sobre `#0D855C` |
| **Labels / Captions** | `600 – 700` | `11px – 12px` | `#67737C` |

---

## Reglas Clave
- **Estilo:** Flat Design limpio, bordes definidos (`1px`–`2px`) y radio base `10px` (`0.625rem`).
- **Contraste WCAG:** mínimo `4.5:1` en texto normal; sobre `#0B4F6C` usar siempre texto `#FFFFFF` o tarjetas `#FFFFFF`.
- **Restricciones:** no añadir otras fuentes ni colores fuera de esta tabla.
