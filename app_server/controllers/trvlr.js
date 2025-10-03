const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = { 
  method: 'GET' ,
  headers: { 
    'Accept': 'application/json'
   },
};

//var fs = require('fs');
//var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* GET travel view */
const trvlr = async function (req, res) {
  //console.log(TRAVEL CONTROLLER BEGIN);
  await fetch(tripsEndpoint, options)
    .then((res) => res.json())
    .then((json) => {
      //console.log(json);  
  res.render('trvlr', { title: 'Travlr Getaways', trips: json, message });
})
    .catch((err) => res.status(500).send(err.message));
};
module.exports = {
  trvlr,
};
