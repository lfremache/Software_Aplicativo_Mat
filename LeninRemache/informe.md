# Mis notas: bases de datos y CMS

**Autor:** Lenin Fabricio Remache Roldan
**Fecha:** 11 de diciembre de 2026
**Temas:** (1) Respaldo y restauración de BD · (2) Seguridad en CMS · (3) Tablas y llaves foráneas

---

## Resumen en una mirada

| Tema | Idea central | Lo que no debo olvidar |
|---|---|---|
| 1. Respaldo y restauración | Copiar los datos para poder volver a un estado correcto | Un respaldo solo vale si se puede restaurar; regla 3-2-1 |
| 2. Seguridad en CMS | Proteger un sistema popular y, por eso, muy atacado | Actualizar, mínimo privilegio, 2FA, HTTPS, respaldos |
| 3. Tablas y FK | Conectar tablas sin duplicar datos | La PK identifica, la FK conecta; integridad referencial |

---

## Tema 1. Resguardo y restauración de bases de datos

### Por qué importa
Los datos son el activo más valioso de un sistema. Se pueden perder por fallos de disco, errores humanos, ataques (como ransomware) o actualizaciones fallidas. El respaldo permite volver a un estado conocido y correcto.

### Conceptos clave
- **Respaldo (backup):** copia de los datos en un momento dado, guardada aparte de la original.
- **Restauración:** recuperar la BD a partir de un respaldo.
- **Respaldo lógico:** archivo con sentencias SQL (p. ej. `mysqldump`). Portable y legible.
- **Respaldo físico:** copia de los archivos de datos del servidor. Más rápido en BD grandes.
- **RPO:** cuántos datos puedo permitirme perder.
- **RTO:** cuánto tiempo puedo estar caído.

### Objetivos
Garantizar disponibilidad, integridad y continuidad del negocio; cumplir normativas de protección de datos; permitir la recuperación ante desastres.

### Tipos de respaldo
| Tipo | Qué copia | Ventaja | Desventaja |
|---|---|---|---|
| Completo | Toda la BD | Restauración simple | Lento y ocupa más espacio |
| Diferencial | Cambios desde el último completo | Restauración rápida | Crece con el tiempo |
| Incremental | Cambios desde el último respaldo (de cualquier tipo) | Muy ligero | Restauración más compleja (requiere la cadena) |

### Paso a paso
1. Definir qué se respalda y con qué frecuencia.
2. Ejecutar el respaldo (con la BD en uso de forma consistente).
3. Guardar la copia en un lugar seguro y distinto al servidor (disco externo, nube; cifrada).
4. Verificar que el archivo no esté corrupto.
5. Ante una falla, restaurar en una BD de destino.
6. Comprobar los datos restaurados.

### Ejemplo práctico (MySQL)
```bash
# Respaldo lógico (tablas InnoDB, sin bloquear escrituras)
mysqldump -u root -p --single-transaction --routines --triggers tienda > tienda_respaldo.sql

# Crear la BD destino y restaurar
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS tienda_restaurada CHARACTER SET utf8mb4;"
mysql -u root -p tienda_restaurada < tienda_respaldo.sql
```
Verificación: `mysql -u root -p -e "SHOW TABLES;" tienda_restaurada`

### Ventajas y desventajas
- **Ventajas:** protege ante fallos; permite migrar y duplicar entornos.
- **Desventajas:** consume espacio y tiempo; un respaldo sin pruebas de restauración puede resultar inútil.

### Buenas prácticas
Regla **3-2-1** (3 copias, 2 medios distintos, 1 fuera del sitio); automatizar; cifrar; **probar restauraciones periódicamente**; controlar quién accede a los respaldos.

### Para recordar
Un respaldo solo vale si se puede restaurar. La estrategia debe ser automática, segura y probada.

---

## Tema 2. Seguridad en CMS

### Por qué importa
Un CMS permite crear y administrar sitios sin programar todo desde cero. Por ser muy populares, son objetivo frecuente de ataques.

### Conceptos clave
**CMS (Content Management System):** software que separa el contenido del diseño y gestiona usuarios, plantillas y extensiones. Ejemplos: WordPress, Joomla, Drupal.
Características: panel de administración, roles de usuario, temas, plugins y base de datos (suele ser MySQL/MariaDB).

### Principales riesgos
Plugins o temas desactualizados o de origen dudoso, contraseñas débiles, fuerza bruta contra el login, inyección SQL, XSS, permisos excesivos, sitios sin HTTPS y falta de copias de seguridad.

### Medidas de protección
| Medida | Qué hacer |
|---|---|
| Contraseñas seguras | Largas, únicas, gestor de contraseñas, doble factor (2FA) |
| Actualizaciones | Mantener actualizados el núcleo, temas y plugins; eliminar los que no se usan |
| Usuarios y permisos | Principio de mínimo privilegio; no usar el usuario «admin» por defecto |
| Ataques comunes | Limitar intentos de login, usar un firewall de aplicación web (WAF), validar y escapar datos |
| SSL/HTTPS | Certificado válido para cifrar la comunicación |
| Copias de seguridad | Respaldo automático de archivos y BD (ver Tema 1) |
| Panel de administración | Cambiar o restringir su acceso (IP, 2FA), cerrar sesión inactiva |

### Paso a paso: endurecer un CMS
1. Instalar solo desde fuentes oficiales.
2. Configurar HTTPS.
3. Crear usuarios con el rol mínimo necesario.
4. Activar 2FA y límite de intentos.
5. Actualizar y auditar plugins.
6. Programar respaldos y probar su restauración.

### Ejemplo práctico (WordPress)
En `wp-config.php` se puede forzar HTTPS en el panel y desactivar el editor de archivos del panel:
```php
define('FORCE_SSL_ADMIN', true);
define('DISALLOW_FILE_EDIT', true);
```

### Ventajas y desventajas de usar CMS
- **Ventajas:** rapidez de desarrollo, comunidad, extensiones.
- **Desventajas:** superficie de ataque amplia por los plugins y dependencia de las actualizaciones.

### Para recordar
La seguridad es un proceso continuo: actualizar, limitar accesos, cifrar y respaldar.

---

## Tema 3. Tablas y llaves foráneas

### Por qué importa
En una BD relacional los datos se organizan en tablas y estas se conectan mediante claves, evitando duplicar información.

### Conceptos clave
- **Tabla:** conjunto de filas (registros) y columnas (campos).
- **Clave primaria (PRIMARY KEY):** identifica de forma única cada fila; no puede ser nula ni repetirse.
- **Clave foránea (FOREIGN KEY):** columna que referencia la clave primaria (o única) de otra tabla.
- **Integridad referencial:** garantiza que toda clave foránea apunte a un registro existente.

### Tipos de relaciones
- **Uno a uno (1:1):** un cliente tiene un perfil.
- **Uno a muchos (1:N):** un cliente tiene muchos pedidos (la FK va en el lado «muchos»).
- **Muchos a muchos (N:M):** un pedido incluye muchos productos y un producto está en muchos pedidos; se resuelve con una tabla intermedia.

### Ejemplo práctico (MySQL, InnoDB)
```sql
CREATE TABLE clientes (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(80) NOT NULL,
  correo     VARCHAR(100) UNIQUE
) ENGINE=InnoDB;

CREATE TABLE pedidos (
  id_pedido  INT AUTO_INCREMENT PRIMARY KEY,
  fecha      DATE NOT NULL,
  id_cliente INT NOT NULL,
  CONSTRAINT fk_pedido_cliente FOREIGN KEY (id_cliente)
    REFERENCES clientes(id_cliente)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE productos (
  id_producto INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(80) NOT NULL,
  precio      DECIMAL(10,2) NOT NULL
) ENGINE=InnoDB;

-- Tabla intermedia para la relación N:M
CREATE TABLE detalle_pedido (
  id_pedido   INT NOT NULL,
  id_producto INT NOT NULL,
  cantidad    INT NOT NULL,
  PRIMARY KEY (id_pedido, id_producto),
  FOREIGN KEY (id_pedido)   REFERENCES pedidos(id_pedido),
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
) ENGINE=InnoDB;

-- Relación 1:1: la FK también es UNIQUE
CREATE TABLE perfiles (
  id_perfil  INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente INT NOT NULL UNIQUE,
  telefono   VARCHAR(20),
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
) ENGINE=InnoDB;
```

Consulta que une las tablas por sus claves:
```sql
SELECT c.nombre, p.id_pedido, p.fecha
FROM clientes c
JOIN pedidos p ON p.id_cliente = c.id_cliente;
```
Insertar un pedido con un `id_cliente` inexistente produce un error: la integridad referencial lo impide.

### Ventajas y desventajas
- **Ventajas:** evita datos huérfanos y duplicados.
- **Desventajas:** inserciones y borrados más estrictos; requiere diseñar bien el orden de carga.

### Buenas prácticas
Nombrar claves de forma consistente; usar el mismo tipo de dato en PK y FK; elegir acciones `ON DELETE`/`ON UPDATE` con criterio; indexar las FK.

### Para recordar
Las claves primarias identifican y las foráneas conectan: juntas sostienen la coherencia de los datos.

---

## Mi lista de repaso

- [ ] Explicar con mis palabras la diferencia entre respaldo completo, diferencial e incremental.
- [ ] Definir RPO y RTO con un ejemplo.
- [ ] Ejecutar un respaldo y una restauración con `mysqldump` y comprobar con `SHOW TABLES`.
- [ ] Nombrar al menos 5 riesgos de un CMS y la medida que corresponde a cada uno.
- [ ] Probar `FORCE_SSL_ADMIN` y `DISALLOW_FILE_EDIT` en un WordPress de prueba.
- [ ] Crear las cuatro tablas del ejemplo y provocar el error de integridad referencial.
- [ ] Distinguir cuándo usar `RESTRICT`, `CASCADE` y `SET NULL`.

---

## Fuentes

- Oracle. *MySQL 8.0 Reference Manual: Backup and Recovery* y *mysqldump*. https://dev.mysql.com/doc/refman/8.0/en/backup-and-recovery.html
- Oracle. *MySQL 8.0 Reference Manual: FOREIGN KEY Constraints*. https://dev.mysql.com/doc/refman/8.0/en/create-table-foreign-keys.html
- WordPress.org. *Hardening WordPress*. https://developer.wordpress.org/advanced-administration/security/hardening/
- OWASP Foundation. *OWASP Top 10*. https://owasp.org/www-project-top-ten/
- Elmasri, R. y Navathe, S. *Fundamentals of Database Systems*. Pearson.
- Silberschatz, A., Korth, H. y Sudarshan, S. *Database System Concepts*. McGraw-Hill.