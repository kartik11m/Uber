const mapService = require("../services/maps.service");
const {validationResult} = require('express-validator');

module.exports.getCoordinates = async (req , res , next) =>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array()});
    }
    const {address} = req.query;

    try{
        const coordinates = await mapService.getAddressCoordinate(address);
        res.status(200).json(coordinates);
    } catch(error){
        res.status(502).json({message : error.message || 'Location lookup failed'});
    }
}

module.exports.getDistanceTime = async (req , res , next) => {
    try{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors: errors.array()});
        }

        const {origin , destination} = req.query;

        const distanceTime = await mapService.getDistanceTime(origin , destination);

        res.status(200).json(distanceTime);

    }catch(err){
        console.error(err);
        res.status(502).json({message : err.message || 'Route lookup failed'});
    }
}

module.exports.getAutoCompleteSuggestions = async (req , res , next) => {
    try{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors : errors.array()});
        }
        const {input} = req.query;
        const suggestions = await mapService.getAutoCompleteSuggestions(input);
        res.status(200).json(suggestions);
    }catch(err){
        console.error(err);
        res.status(502).json({message : err.message || 'Location suggestions failed'});
    }
}
