const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

app.use(express.static(path.join(__dirname, 'public')));

// routes
const travelRoutes = require('./app_server/routes/travel');
app.use('/', travelRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Travlr running on http://localhost:${port}`));
