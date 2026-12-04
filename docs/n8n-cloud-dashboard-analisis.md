# Análisis del panel de n8n Cloud (`app.n8n.cloud/dashboard`)

Fecha del relevamiento: 2026-12-04. Instancia revisada: `addonai-test` (`addonai-test.app.n8n.cloud`), plan **Trial**.
Solo se leyó el contenido de cada página; no se cambió ninguna configuración.

El panel es la consola de administración de la instancia en la nube, distinta del editor de workflows (`addonai-test.app.n8n.cloud`). Tiene seis páginas en el menú lateral.

| Página | Ruta | Para qué sirve |
| --- | --- | --- |
| Overview | `/dashboard` | Resumen del estado y la actividad |
| Instance settings | `/manage` | Versión, zona horaria, ejecuciones, nodos |
| Assistant credits | `/manage/assistant` | Créditos del asistente de IA |
| Gateway credits | `/manage/gateway` | Créditos para modelos y servicios externos |
| Billing | `/manage/billing` | Plan y datos de facturación |
| Export | `/manage/export` | Descarga de copias de los workflows |

Elementos comunes: barra superior con los días que quedan de prueba y el botón **Upgrade plan** (`/account/change-plan`); menú inferior **Help & resources**; botón **Sign out**; selector de tema (System, Light, Dark); pie con Status page (`status.n8n.cloud`), Impressum, Privacy Policy y Terms of Service.

---

## 1. Overview (`/dashboard`)

Es la portada. Muestra:

- **Tarjeta de la instancia**: nombre `addonai-test`, estado **Online**, URL, **0 workflows activos**, botones **Settings** (lleva a `/manage`) y **Open instance** (abre el editor).
- **Details** (desplegable): ejecuciones usadas, **0 de 1.000**, y versión de n8n, **3.4.4** (con enlace a las notas de la versión).
- **Assistant credits**: **800 créditos**, con enlace **Manage**.
- **Gateway credits**: **2,00 USD**, con enlace **Manage**.
- **Recent activity**: registro de eventos de la cuenta. Hay dos: "$2.00 free Gateway credit granted" y "Account created".

Lectura: es una cuenta recién creada con un crédito de bienvenida de Gateway y sin uso.

## 2. Instance settings (`/manage`)

Configura el comportamiento de la instancia. Arriba muestra el estado (**Online**) y el botón **Restart**.

**Updates** (cómo y cuándo cambia de versión; un cambio de versión reinicia la instancia):

- **n8n version**: 3.4.4 (Latest Stable), con selector y enlace al changelog.
- **Release track**: **Stable** (recomendado para producción) o **Beta**.
- **Update cadence**: **Every 2 weeks** (recomendado; toda instancia se actualiza al menos cada 2 semanas por seguridad) o **Every new release**.
- **Maintenance window**: **Anytime** o **Pick a window**. Una actualización causa de 1 a 2 minutos de caída. Las horas se muestran en UTC-05:00 (Bogotá).

**Runtime** (cómo ejecuta workflows y qué guarda; cambiar algo aquí reinicia la instancia):

- **Time zone**: zona horaria por defecto de los workflows. Actual: (UTC-05:00) Bogotá.
- **Executions to save**: qué ejecuciones se guardan en el historial: **Manual**, **Failed**, **Successful**. Las tres están marcadas.
- **Gateway credits** (interruptor, activado): permite que los usuarios de la instancia usen modelos y servicios compatibles con créditos Gateway.
- **Verified community nodes** (activado): permite instalar paquetes de nodos de la comunidad que n8n ha verificado.
- **Disable all community nodes** (desactivado): apaga todos los nodos de la comunidad si la instancia no arranca.

**Danger zone**: **Delete account** borra la instancia, los workflows, las ejecuciones y las credenciales de forma permanente e irreversible.

Observación para DAL: la zona horaria y el guardado de ejecuciones afectan a cualquier workflow que se use como referencia o prueba de triggers programados.

## 3. Assistant credits (`/manage/assistant`)

Gestiona los créditos del **n8n Assistant**, el asistente de IA que planifica, construye y prueba workflows dentro del editor. Cada acción del asistente consume créditos; cada plan incluye créditos mensuales (la prueba incluye 800).

Capacidades que anuncia: construir workflows desde una instrucción, construir agentes de IA, editar y ampliar workflows, probar y corregir errores, conectar servidores MCP e investigar en la web.

Secciones:

- **Balance**: **800 / 800** créditos incluidos restantes; **0** créditos extra (no se compró recarga). Botón **Top up** para comprar más. Última actualización: 4 dic 2026, 09:22.
- **Spend**: créditos gastados en los últimos 7 días: **0**. "No Assistant usage in this period."
- **Top users**: usuarios que más gastan, en los últimos 7 días: **0**, sin uso.

Enlaces: How credits work, Documentation y Credit terms.

## 4. Gateway credits (`/manage/gateway`)

Gestiona los créditos **Gateway**, que pagan modelos de IA y servicios conectados **sin usar claves de API propias**. El uso se factura por llamada, a la tarifa de cada servicio (enlace **Gateway prices**).

Servicios que ofrece: OpenAI, Anthropic, Google Gemini, MiniMax, Moonshot, Alibaba Cloud, Typesafe AI, Firecrawl, Browserbase, Brave Search, PDF.co, LlamaIndex y CloudConvert. Botón **View services** para ver el detalle.

Secciones:

- **Balance**: **2,00 / 2,00 USD** restantes del crédito gratuito. Botón **Top up**. Última actualización: 4 dic 2026, 09:21.
- **Top-up history**: historial de recargas (mostraba "Loading…" al leerlo).
- **Spend**: **0,00 USD** gastados en los últimos 7 días y en total. "No Gateway spend in this period."

## 5. Billing (`/manage/billing`)

- **Current plan**: **Trial**, con botón **Upgrade plan**.
- Uso: **0 de 1.000** ejecuciones de prueba usadas. **Workflows activos ilimitados**.
- **Billing details**: "No billing details". El proveedor de pagos aún no envió datos de facturación; hay un botón **Refresh**.
- Para problemas de facturación hay un enlace **Submit a ticket**.

## 6. Export (`/manage/export`)

- Descarga una copia de los **workflows** desde una copia de seguridad de n8n Cloud.
- La instancia se respalda automáticamente. Las descargas incluyen **solo workflows, nunca credenciales**.
- Estado actual: **No backups available yet**. Es normal si la instancia es nueva o estuvo mucho tiempo apagada.

---

## Resumen

| Aspecto | Valor observado |
| --- | --- |
| Plan | Trial (14 días de prueba al abrir) |
| Versión de n8n | 3.4.4, canal Stable |
| Ejecuciones | 0 de 1.000 |
| Workflows activos | 0 |
| Assistant credits | 800 de 800 |
| Gateway credits | 2,00 USD de 2,00 USD |
| Facturación | Sin datos de pago |
| Backups | Ninguno todavía |

Acciones sensibles del panel, que no se tocaron: **Restart**, **Delete account**, **Upgrade plan**, **Top up** y los cambios de versión, de canal o de zona horaria.
