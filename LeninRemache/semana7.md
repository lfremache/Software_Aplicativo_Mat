# Semana 7 – Panel de administración de Joomla

**Estudiante:** Lenin Fabricio Remache Roldan
**Instituto:** Instituto Superior Tecnológico Particular Sudamericano (Cuenca)
**Curso:** 3A – Desarrollo de Software
**Fecha:** 7 de diciembre de 2026
**GitHub:** [lfremache](https://github.com/lfremache)
**Entorno:** Joomla 5.4.12 instalado en local (sitio `sitio1`)

---

## Objetivo

Reconocer y describir la interfaz del panel de administración (backend) de Joomla: la barra superior, el menú lateral izquierdo y los módulos o widgets del Dashboard, explicando para qué sirve cada uno y cómo lo utilizo para gestionar mi sitio.

---

## 1. Vista general del Dashboard

Al iniciar sesión en el backend llego al **Home Dashboard**, la pantalla principal del panel. A la izquierda está el menú lateral, arriba la barra superior y en el centro los widgets con el estado del sitio, accesos directos y la actividad reciente.

![Captura 1 – Home Dashboard](capturas/captura-01-dashboard.png)

### 1.1 Barra superior

- **Versión de Joomla:** muestra la versión instalada (5.4.12).
- **Take a Tour:** abre recorridos guiados que me enseñan a usar el panel paso a paso.
- **Post Installation Messages:** mensajes posteriores a la instalación (tengo 3 pendientes) con recomendaciones de configuración.
- **sitio1:** enlace para abrir el sitio público (frontend) y ver cómo lo ve un visitante.
- **User Menu:** acceso a mi perfil, edición de cuenta y cierre de sesión.

---

## 2. Menú lateral izquierdo

El menú se comporta como un acordeón: al desplegar una sección, la anterior se cierra. Con **Toggle Menu** lo puedo contraer o expandir para ganar espacio.

- **Home Dashboard:** me lleva de regreso a la vista principal, con los accesos directos y los módulos de estado.

### 2.1 Content (Contenido)

Desde aquí administro todo el material que publico en el sitio. Varios elementos tienen un botón **+** para crear uno nuevo directamente.

- **Articles:** creo, edito, publico o archivo los artículos.
- **Categories:** organiza los artículos en categorías jerárquicas.
- **Featured Articles:** controlo qué artículos aparecen destacados.
- **Fields / Field Groups:** creo y agrupo campos personalizados para añadir información extra a los contenidos.
- **Media:** gestor de archivos multimedia; subo y organizo imágenes, documentos y carpetas.
- **Site Modules / Administrator Modules:** administro los bloques funcionales y visuales, tanto del sitio público como del panel de administración.

![Captura 2 – Menú lateral: Content](capturas/captura-02-menu-content.png)

### 2.2 Menus

Aquí configuro la estructura de navegación de la página:

- **Manage:** creo y configuro los distintos menús.
- **All Menu Items:** listado general de todos los enlaces de menú creados.
- **Main Menu (+):** acceso directo al menú principal del sitio (el ícono de casa indica que es el menú por defecto), con un atajo (+) para añadir un ítem nuevo rápidamente.

![Captura 3 – Menú lateral: Menus](capturas/captura-03-menu-menus.png)

### 2.3 Components (Componentes)

Extensiones o aplicaciones integradas de mayor alcance:

- **Banners:** gestiona anuncios publicitarios y clientes.
- **Contacts:** administra la información de contacto y sus formularios.
- **News Feeds:** configura fuentes de noticias externas (RSS/Atom).
- **Smart Search:** configura e indexa el buscador inteligente del sitio.
- **Tags:** crea y administra etiquetas para clasificar el contenido.

![Captura 4 – Menú lateral: Components](capturas/captura-04-menu-components.png)

### 2.4 Users (Usuarios)

Controlo cuentas, permisos y auditoría:

- **Manage:** creo, edito, activo o bloqueo usuarios.
- **Groups / Access Levels:** defino los roles y los niveles de permiso que determinan quién puede ver o editar cada sección.
- **Fields / Field Groups:** campos personalizados para los perfiles de usuario.
- **User Notes / User Note Categories:** notas administrativas internas sobre los usuarios.
- **Privacy:** consentimientos y solicitudes de privacidad de datos.
- **User Actions Log:** registro de auditoría con las acciones de los usuarios en el panel.
- **Mass Mail Users:** envío de correos masivos a grupos de usuarios.
- **Messaging:** mensajería interna entre administradores.

![Captura 5 – Menú lateral: Users](capturas/captura-05-menu-users.png)

### 2.5 System y Help

- **System:** configuración global del sistema; plantillas, idiomas, mantenimiento, actualizaciones e instalación de extensiones.
- **Help:** acceso directo a la documentación oficial y a los recursos de ayuda de Joomla.

---

## 3. Módulos y widgets del Dashboard

### 3.1 Site y System

- **Site:** accesos rápidos con un botón de creación directa (+) para **Users**, **Articles**, **Article Categories**, **Media**, **Modules** y **Plugins**.
- **System:** tres herramientas administrativas clave:
  - **Global Checkin:** desbloquea elementos que quedaron bloqueados tras una edición interrumpida.
  - **Cache:** limpia la caché para que se reflejen los cambios recientes.
  - **Global Configuration:** configuración general del sitio (SEO, servidor, base de datos, permisos y depuración).

*(Ver Captura 1: widgets Site y System en la parte superior del Dashboard.)*

### 3.2 Notifications y Sample Data

- **Notifications:** tarjetas con el estado del entorno. En mi instalación aparecen:
  - *Automated Updates are disabled* (naranja, aviso).
  - *Joomla is up to date*.
  - *Extensions are up to date*.
  - *Overrides are up to date*.
  - *No urgent privacy requests*.
- **Sample Data:** instala datos de prueba (**Blog Sample Data** o **Multilingual Sample Data**) con el botón **Install**, para explorar estructuras ya configuradas.

*(Ver Captura 1: widgets Notifications y Sample Data.)*

### 3.3 Actividad y usuarios

- **Latest Actions:** historial de actividad reciente en el panel. En mi caso muestra los inicios de sesión del usuario `root` y cuando pospuse el recorrido guiado *Welcome to Joomla!*.
- **Logged-in Users:** usuarios conectados en ese momento, su ubicación (*Administration* o *Site*) y fecha y hora de acceso. Aparece `admin` en *Administration*.

![Captura 6 – Parte inferior del Dashboard: Latest Actions, Logged-in Users, artículos, Privacy y atajos](capturas/captura-06-dashboard-parte-inferior.png)

### 3.4 Artículos, privacy y personalización

- **Recently Added Articles / Popular Articles:** listados rápidos de los artículos creados recientemente y de los más visitados. Como aún no he creado artículos, ambos muestran *No Articles have been created yet*.
- **Privacy Dashboard:** resumen del estado de las solicitudes de privacidad (*No Information Requests have been submitted yet*).
- **Add module to the dashboard (+):** permite añadir módulos personalizados al tablero principal.
- **Keyboard Shortcuts (J y luego X):** atajo de teclado que abre la lista de comandos rápidos de la interfaz.

*(Ver Captura 6: Recently Added Articles, Popular Articles, Privacy Dashboard, botón + y atajos de teclado.)*

---

## 4. Configuración de un widget del Dashboard

Cada widget tiene un ícono de engranaje en su esquina. Al presionarlo se despliega un menú con dos opciones: **Edit** (editar el módulo) y **Unpublish** (despublicarlo para ocultarlo del Dashboard).

![Captura 7 – Menú del engranaje](capturas/captura-07-menu-engranaje.png)

Como ejemplo abrí **Edit** en *Popular Articles*, que lleva a la pantalla `Modules: Popular Articles`:

- **Botones superiores:** *Save*, *Save & Close*, *Close* y *Help*.
- **Pestañas:** *Module* (configuración principal), *Advanced* y *Permissions*.
- **Items to Display:** cantidad de artículos que se listan (5).
- **Category:** filtra por categoría (*Any Category*).
- **Authors:** filtra por autor (*Anyone*).
- **Title (Show):** muestra u oculta el título del módulo.
- **Position:** zona donde aparece el módulo; `cpanel` corresponde al Dashboard.
- **Status:** estado del módulo (*Published*).
- **Start / Finish Publishing:** fechas opcionales de inicio y fin de publicación.

![Captura 8 – Configuración del módulo Popular Articles](capturas/captura-08-config-modulo-popular.png)

---

## 5. Resumen de la estructura del panel

| Zona | Función principal |
|---|---|
| Barra superior | Versión, recorridos guiados, mensajes, enlace al sitio y menú de usuario |
| Content | Crear y organizar artículos, categorías, campos y multimedia |
| Menus | Definir la navegación del sitio |
| Components | Banners, contactos, feeds, buscador y etiquetas |
| Users | Cuentas, roles, permisos, privacidad y auditoría |
| System | Configuración global, plantillas, idiomas y actualizaciones |
| Help | Documentación oficial |
| Widgets del Dashboard | Estado del sitio, accesos rápidos y actividad reciente |

---

## 6. Conclusiones

- El panel de Joomla agrupa todas las tareas de administración en un menú lateral claro, con secciones separadas para contenido, navegación, extensiones, usuarios y sistema.
- Los widgets del Dashboard me dan una vista rápida del estado del sitio (actualizaciones, privacidad, usuarios conectados) sin tener que entrar a cada sección.
- Herramientas como Global Checkin, Cache y Global Configuration son clave para el mantenimiento diario.
- La gestión de grupos y niveles de acceso permite controlar con precisión quién puede ver o editar cada parte del sitio.
- Los widgets son módulos configurables: puedo editarlos, despublicarlos o añadir otros según lo que necesite ver en mi Dashboard.

---

## Capturas

Referencias de imágenes (carpeta `capturas/`):

1. `captura-01-dashboard.png`
2. `captura-02-menu-content.png`
3. `captura-03-menu-menus.png`
4. `captura-04-menu-components.png`
5. `captura-05-menu-users.png`
6. `captura-06-dashboard-parte-inferior.png`
7. `captura-07-menu-engranaje.png`
8. `captura-08-config-modulo-popular.png`
