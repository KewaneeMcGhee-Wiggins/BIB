const express = require('express');
const app = express();
const bodyParser = require('body-parser');

const PORT = process.env.PORT || 3000;
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || '';

// In-memory store for submitted client intake forms (no database yet).
let clientIntakeSubmissions = [];

app.use('/', express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.get('/', (req, res) => res.render('index.ejs'));
app.get('/newMember', (req, res) => res.render('clients.ejs'));
app.get('/about', (req, res) => res.render('about.ejs'));
app.get('/clients', (req, res) => res.render('clients.ejs'));
app.get('/donators', (req, res) => res.render('donators.ejs'));
app.get('/clientReviews', (req, res) => res.render('clientReviews.ejs'));
app.get('/map', (req, res) => res.render('map.ejs', { mapsApiKey: GOOGLE_MAPS_API_KEY }));
app.get('/faQs', (req, res) => res.render('faQs.ejs'));

app.post('/clients', (req, res) => {
  clientIntakeSubmissions.push(req.body);
  res.redirect('/');
});

app.listen(PORT, () => console.log(`Breast Is Best app listening on port ${PORT}`));

