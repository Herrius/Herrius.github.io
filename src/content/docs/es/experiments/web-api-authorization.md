---
title: "Donde Aprueba QA: Autorización por Objeto y Sesiones Vivas"
description: Hallazgos recurrentes en Web, API y Android extraídos de 12 evaluaciones caja negra y caja gris.
sidebar:
  label: "Autorización Web y API"
  order: 4
---

A lo largo de **12 evaluaciones de seguridad ofensiva** desde junio de 2025 cubriendo más de **25 activos web**, **47 IPs** y **3 aplicaciones Android** bajo metodología OWASP WSTG, las fallas de mayor impacto sobrevivieron de forma consistente a suites de QA y auditorías TLS.

## 1. Autorización por Objeto y Función (IDOR / BOLA / BFLA)

Las pruebas funcionales validan que un usuario autenticado vea su propia factura o perfil. Rara vez comprueban si el Usuario A puede consultar el ID del Usuario B o invocar una operación administrativa oculta en la interfaz.

```http
GET /api/v1/invoices?id=1042 HTTP/1.1
Authorization: Bearer <token_usuario_A>
-> 200 OK (propietario legítimo)

GET /api/v1/invoices?id=1043 HTTP/1.1
Authorization: Bearer <token_usuario_A>
-> Debe devolver 403 Forbidden (validación de propiedad en servidor)
```

## 2. Revocación Real de Sesión tras Logout

El cierre de sesión en cliente suele limpiar almacenamiento local o cookies en el navegador mientras deja el JWT o sesión aceptados en backend hasta su expiración. El reenvío manual del token detecta esta brecha de inmediato.

## 3. Fronteras Móvil-API (Android)

El análisis estático y dinámico sobre builds Android (con JADX, APKTool, MobSF, ADB y Frida/Objection en laboratorio) expone con frecuencia llaves de servicio embebidas en recursos compilados y reglas de negocio validadas solo en el dispositivo.

## Implicación Práctica

Los barridos automáticos DAST/SAST cubren una línea base, pero las matrices **actor x operación x objeto** y el reuso de sesiones tras logout requieren validación ofensiva manual.
