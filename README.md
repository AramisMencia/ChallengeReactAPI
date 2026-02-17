# Nimble Gravity – React API Challenge

Mini aplicación en React desarrollada como parte del proceso de selección para el rol de Junior Fullstack Developer.

La aplicación permite:

1. Obtener mis datos (o los datos) del candidato a través de su email.
2. Consultar la lista de posiciones abiertas en Nimble Gravity.
3. Enviar una postulación a una posición incluyendo la URL del repositorio en GitHub.

---

## 🚀 Tecnologías utilizadas

- React (Vite)
- JavaScript (ES6+)
- Fetch API

---

## 🧠 Decisiones técnicas

- Separación de responsabilidades:
  - `serv/api.js` centraliza las llamadas a la API.
  - `JobLista` y `JobItem` como componentes independientes.
- Manejo de:
  - Estados de carga
  - Estados de error
  - Validación básica del input
- Uso de `async/await` para correcto flujo asíncrono.
- Validación de `response.ok` y `response.status`.
- Manejo de errores provenientes del backend mostrando mensajes en UI.

---

## 📂 Estructura del proyecto

src/
 - comp/
   - JobLista.jsx
   - JobItem.jsx
 - serv/
   - api.js
 - App.jsx
 - main.jsx


---

## ⚙️ Cómo ejecutar el proyecto

1. Clonar este repositorio:

git clone https://github.com/AramisMencia/ChallengeReactAPI.git

2. Instalar dependencias

npm install

3. Ejecutar el servidor 

npm run dev

4. Abrir en el navegador de forma local

http://localhost:5173


---

Autor: Mencia, Aramis Oscar
