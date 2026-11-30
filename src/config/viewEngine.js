const path = require('path'); // Import the path library => Common Js
const express = require('express'); // Import the express library => Common Js

const configViewEngine = (app) => {
    //config template engine
    app.set('views', path.join('./src', 'views')); // Thư mục chứa các file template
    app.set('view engine', 'ejs')

    //config static file: Imgaes, CSS, JS
    app.use(express.static(path.join('./src', 'public'))); // Thư mục chứa các file tĩnh (css, js, images, ...)
}

module.exports = configViewEngine;