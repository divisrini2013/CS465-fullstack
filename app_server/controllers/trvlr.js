/* GET travel view */
const trvlr = (req, res) => {
  res.render('trvlr', { title: 'Travlr Getaways' });
};
module.exports = {
  trvlr,
};
