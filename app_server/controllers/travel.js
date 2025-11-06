const baseNav = {
  home: false, travel: false, rooms: false, meals: false,
  news: false, about: false, contact: false
};

exports.index = (req, res) => 
  res.render('index',   { layout: 'layouts/layout', title: 'Travlr Getaways', nav: { ...baseNav, home: true } });

exports.about = (req, res) =>
  res.render('about',   { layout: 'layouts/layout', title: 'About - Travlr Getaways', nav: { ...baseNav, about: true } });

exports.contact = (req, res) =>
  res.render('contact', { layout: 'layouts/layout', title: 'Contact - Travlr Getaways', nav: { ...baseNav, contact: true } });

exports.meals = (req, res) =>
  res.render('meals',   { layout: 'layouts/layout', title: 'Meals - Travlr Getaways', nav: { ...baseNav, meals: true } });

exports.news = (req, res) =>
  res.render('news',    { layout: 'layouts/layout', title: 'News - Travlr Getaways', nav: { ...baseNav, news: true } });

exports.rooms = (req, res) =>
  res.render('rooms',   { layout: 'layouts/layout', title: 'Rooms - Travlr Getaways', nav: { ...baseNav, rooms: true } });

exports.travel = (req, res) =>
  res.render('travel',  { layout: 'layouts/layout', title: 'Travel - Travlr Getaways', nav: { ...baseNav, travel: true } });
