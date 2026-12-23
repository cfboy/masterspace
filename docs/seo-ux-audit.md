# Auditoría SEO, accesibilidad y UX

Diciembre 2026. Mediciones locales sobre el build de producción (móvil, 4x CPU, ~1.6 Mbps, 150 ms).

| Medida                              | Antes        | Después       |
| ----------------------------------- | ------------ | ------------- |
| LCP móvil simulado                  | 10.6 s       | 0.9 s         |
| JavaScript transferido              | 1,629 KB     | 101 KB        |
| CLS                                 | 0.022        | 0             |
| Reglas axe (WCAG 2.2 AA) con fallos | 8            | 0             |
| Contenido en el HTML sin JavaScript | Ninguno      | Página entera |
| URLs indexables                     | 1 (solo una) | 2 (ES y EN)   |

## Corregido

| Prioridad | Problema                                                                         | Solución                                                    |
| --------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Crítica   | El HTML llegaba vacío a los buscadores                                           | Prerender de `/` y `/en/` con contenido de Sanity           |
| Crítica   | Cada visitante descargaba el Studio de Sanity (1.4 MB)                           | Entrada separada para `/admin`                              |
| Crítica   | Formulario sin etiquetas accesibles; los errores de envío solo iban a la consola | Etiquetas, autocompletado y estados de envío, error y éxito |
| Alta      | `hreflang` ES y EN apuntaban a la misma URL                                      | Una URL por idioma, recíprocas, con `x-default`             |
| Alta      | Las URLs inexistentes respondían 200                                             | `404.html` con estado 404 en Netlify                        |
| Alta      | Servicios ocultos en un acordeón que no estaba en el HTML                        | Texto y fotos siempre visibles                              |
| Alta      | Contraste insuficiente (hasta 1.9:1 en tema claro)                               | Tokens nuevos que cumplen AA                                |
| Media     | Título de 88 caracteres y descripción de 222                                     | Título de 61 y descripción de 152                           |
| Media     | Datos estructurados mínimos                                                      | `GeneralContractor`, servicios, credenciales y fundador     |
| Media     | Menú móvil sin foco controlado; botones de menos de 44 px                        | `<dialog>` nativo y objetivos de 44 px                      |
| Media     | Títulos ilegibles sobre las fotos del portafolio                                 | Título debajo de la foto                                    |
| Baja      | Ícono de Apple en SVG (no soportado), fuentes de terceros, sitemap manual        | PNG, fuentes propias y sitemap generado                     |

## Pendiente fuera del código

1. Webhook de Sanity a un build hook de Netlify, para que Google reciba los cambios del CMS.
2. Google Search Console: verificar el dominio y enviar `sitemap.xml`.
3. Perfil de Empresa en Google con el mismo nombre, teléfono y web.
4. Textos en Sanity: "Comcrete Plaster", "Airbnb Remodelation", "Microcement In Bathroom" (versión en español), "Rincon" sin tilde.
5. Texto alternativo por foto: campos nuevos en Sanity. Sin ellos se usa el título y el lugar.
6. Páginas por servicio (microcemento, estuco veneciano, remodelación de baños) cuando haya contenido real. Es la mejor oportunidad para posicionar búsquedas específicas.
