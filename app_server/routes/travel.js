const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/travel');

router.get('/', ctrl.index);
router.get('/about', ctrl.about);
router.get('/contact', ctrl.contact);
router.get('/meals', ctrl.meals);
router.get('/news', ctrl.news);
router.get('/rooms', ctrl.rooms);
router.get('/travel', ctrl.travel);

module.exports = router;
