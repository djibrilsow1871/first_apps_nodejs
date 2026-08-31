// app.js
 const express = require('express');

 //ON CREE NOTRE APPLICATION EXPRESS

    const app = express();

    // midlleware pour parser le corps des requêtes en JSON
    app.use(express.json());
    //ON EXPORTE NOTRE APPLICATION POUR POUVOIR L'UTILISER DANS SERVER.JS
    module.exports = app;
    