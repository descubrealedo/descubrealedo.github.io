# Medición del crecimiento de Descubre Aledo

## Auditoría inicial — 2026-12-22
Verificado en main: robots.txt permite rastreo general y excluye /r/; sitemap.xml contiene ocho URLs; portada, turismo y fiestas tienen título, descripción y canonical propios. No se ha comprobado indexación real, tráfico ni configuración de Analytics. No confundir código presente con resultados en buscadores.

## Instrumentación propuesta
- Search Console: verificar propiedad de dominio mediante DNS por el titular, enviar sitemap y revisar cobertura, clics, impresiones, CTR y posición por consulta y página.
- GA4: verificar si existe propiedad antes de crear otra. Revisar consentimiento y aviso de privacidad antes de activar etiquetas. No enviar teléfonos, mensajes, nombres ni otros datos personales.
- Eventos propuestos: business_view (business_id, category), business_contact (business_id, method: phone/whatsapp/web), map_open, guide_view (guide_id). Usar identificadores públicos estables, evitar duplicados y validar en DebugView. Marcar business_contact como evento clave si procede.
- Canales: búsqueda orgánica, redes, directo, referencias y referencias IA identificables por dominio de origen. Mantener tráfico sin atribución separado; no inferir que directo equivale a IA. Search Console y GA4 tienen métricas distintas y no deben sumarse.

## Panel privado Noniay
Filtros por fechas, canal y página; visitas/sesiones, eventos clave, tasa de sesiones con evento clave, variación absoluta y porcentual frente al periodo anterior equivalente. Mostrar fuente, última actualización, cobertura y ausencia de datos. No mostrar cero cuando no existe conexión. Datos de demostración claramente etiquetados. Credenciales solo en servidor privado, nunca en GitHub Pages.

## Prioridades
1. Confirmar propiedades existentes y consentimiento.
2. Verificar indexación de las ocho URLs y rastreo efectivo de buscadores.
3. Implementar eventos y comprobar duplicados, navegación móvil y ausencia de datos personales.
4. Conectar fuentes al panel privado con acceso mínimo de lectura.
5. Revisar semanalmente consultas locales y crear páginas útiles con fuentes verificables.

## Criterios de aceptación
Sin credenciales en repositorio público; no activar seguimiento antes de resolver privacidad; pruebas documentadas; métricas reales diferenciadas de simulación; no prometer posicionamiento ni citas de IA.

Estado: propuesta en rama independiente. No se ha desplegado ni activado seguimiento.
