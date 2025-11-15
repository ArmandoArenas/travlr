const baseNav = {
  home: false, travel: false, rooms: false, meals: false,
  news: false, about: false, contact: false
};

const fs = require('fs');
const path = require('path');

const trips = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../../data/trips.json'), 'utf8')
);

exports.index = (req, res) =>
  res.render('index', { title: 'Travlr Getaways', nav: { ...baseNav, home: true } });

exports.about = (req, res) =>
  res.render('about', { title: 'About - Travlr Getaways', nav: { ...baseNav, about: true } });

exports.contact = (req, res) =>
  res.render('contact', { title: 'Contact - Travlr Getaways', nav: { ...baseNav, contact: true } });

exports.meals = (req, res) =>
  res.render('meals', { title: 'Meals - Travlr Getaways', nav: { ...baseNav, meals: true } });

exports.news = (req, res) =>
  res.render('news', { title: 'News - Travlr Getaways', nav: { ...baseNav, news: true } });

exports.rooms = (req, res) =>
  res.render('rooms', { title: 'Rooms - Travlr Getaways', nav: { ...baseNav, rooms: true } });

exports.travel = (req, res) =>
  res.render('travel', { title: 'Travlr Getaways', trips });
