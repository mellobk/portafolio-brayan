# Ask Brayan

Desde la raíz ejecuta npm ci y npm run dev. Abre /ask-brayan/. La interfaz busca por palabras en fichas bilingües preparadas a partir del CV. Cuando detecta un modelo local ya disponible, intenta resumir los fragmentos. Esta vía depende del navegador. Sin el modelo utiliza el texto de las fichas.

La API independiente de prueba en http://127.0.0.1:8200/docs usa búsqueda por palabras sin generación. POST /ask recibe {"question":"¿Qué experiencia tiene en React?","language":"es"}. Devuelve answer y sources. Si no hay coincidencias, devuelve null y una lista vacía. Las etiquetas no cubren todas las formulaciones. Revisa preguntas desconocidas antes de ampliar el corpus.
