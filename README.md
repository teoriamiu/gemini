# Gemini Bridge 🚀

Gemini Bridge es una aplicación de chat moderna construida con **React, Vite, Tailwind CSS y Firebase**. Utiliza **Firebase Cloud Functions** para interactuar con la API de Google Gemini de forma segura, protegiendo tu clave de API en el servidor.

## ✨ Características

- **Seguridad:** API Keys protegidas mediante Firebase Secret Manager.
- **Autenticación:** Inicio de sesión con Google.
- **Historial:** Mensajes guardados en tiempo real en Firestore.
- **Modelos:** Soporte para la serie Gemini 3 (Flash, Pro, Lite).
- **Diseño:** Interfaz minimalista con modo oscuro y animaciones fluidas.

---

## 🛠️ Requisitos Previos

1.  **Node.js** (v18 o superior).
2.  Una cuenta en [Firebase Console](https://console.firebase.google.com/).
3.  Una clave de API de Gemini, obtenida en [Google AI Studio](https://aistudio.google.com/).
4.  Instalar el CLI de Firebase globalmente:
    ```bash
    npm install -g firebase-tools
    ```

---

## 🚀 Guía de Despliegue (Paso a Paso)

### 1. Preparación del Proyecto
Clona este repositorio e instala las dependencias:
```bash
npm install
cd functions && npm install && cd ..
```

### 2. Configuración en Firebase Console
1.  **Crear Proyecto:** Crea un nuevo proyecto en [Firebase](https://console.firebase.google.com/).
2.  **Habilitar Authentication:** Ve a "Authentication" -> "Sign-in method" y habilita **Google**.
3.  **Habilitar Firestore:** Ve a "Firestore Database" y crea una base de datos en modo producción (o prueba).
4.  **Registrar Web App:**
    - Haz clic en el icono `</>` (Web) para añadir una aplicación.
    - Ponle un nombre (ej. `Gemini Bridge`).
    - Copia el objeto `firebaseConfig` que te proporcionarán.
5.  **Plan Blaze:** Para usar Cloud Functions de 2ª generación, tu proyecto debe estar en el plan **Blaze** (pago por uso, aunque tiene un nivel gratuito generoso).

### 3. Configuración Local
1.  **Vincular el proyecto:**
    ```bash
    firebase use --add tu-id-de-proyecto
    ```
2.  **Configurar claves web:**
    Abre el archivo `firebase-applet-config.json` y reemplaza los valores de marcador de posición (`YOUR_PROJECT_ID`, `YOUR_API_KEY`, etc.) con los datos que copiaste de la consola de Firebase.

### 4. Configuración de Seguridad (Clave Gemini)
Este paso es fundamental para que la app pueda "hablar" con Gemini:
```bash
firebase functions:secrets:set GEMINI_API_KEY
```
*Cuando se te solicite, pega tu clave de API de Google AI Studio.*

### 5. Despliegue Final
Construye el frontend y sube todo a Firebase:
```bash
npm run build
firebase deploy
```

---

## 💻 Desarrollo Local

Para probar la aplicación localmente sin gastar cuota de Firebase (usando emuladores):

1.  Asegúrate de tener instalada la Java Runtime Environment (JRE).
2.  Ejecuta los emuladores:
    ```bash
    firebase emulators:start
    ```

---

## 📄 Estructura del Proyecto

- `/src`: Aplicación frontend en React.
- `/functions`: Backend en Cloud Functions (Node.js).
- `firestore.rules`: Reglas de seguridad para la base de datos.
- `firebase.json`: Configuración de despliegue.

## ⚖️ Licencia
Este proyecto es de código abierto. ¡Siéntete libre de clonarlo y mejorarlo!
