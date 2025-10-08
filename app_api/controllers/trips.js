const mongoose = require('mongoose');
const Trip = require('../models/travlr'); //Register Model
const Model = mongoose.model('trips');

//GET: /trips - lists all the trips
//Regardless of outcome, response must include HTML status code
//and JSON message to the requesting client
const tripsList = async (req, res) => {
    const q = await Model
        .find({'code' : req.params.tripCode}) //Return single record
        .exec();

        
        
        console.log(q);

if(!q)
{//Database returned no data
    return res
        .status(404)
        .json(err);
} else {//Return resulting trip list
    return res
        .status(200)
        .json(q);
}
};

module.exports = {
    tripsList,
    tripsFindByCode
};

//POST: /trips - Add a new trip
//Regardless of outcome, response must include HTML status code
//and JSON message to the requesting client
const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    const q = await newTrip.save();
    if(!q) {//Database returned no data
        return res
            .status(400)
            .json(err);
    } else {//Return resulting trip list
        return res
            .status(201)
            .json(q);
    }
};

//GET: /trips/:tripCode - Return a single trip by trip code
//Regardless of outcome, response must include HTML status code
//and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .findOne({'code' : req.params.tripCode}) //Return single record
        .exec();
    if(!q) {//Database returned no data
        return res
            .status(404)
            .json(err);
    }
    else {//Return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip
};