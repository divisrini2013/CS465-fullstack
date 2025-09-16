var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* GET travel view */
const trvlr = (req, res) => {
  res.render('trvlr', { title: 'Travlr Getaways' });
};
module.exports = {
  trvlr,
};
