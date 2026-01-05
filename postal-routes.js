import express from 'express';
import { cleanedGeoData } from './geoData.js';

const routes = express.Router();


routes.post('/query-geo', async(req, res, next) => {
    const geoData = req.body.data;
    console.log('Geo data received: \n', geoData); //debug check to ensure input received
    //pass input received cleaner function
    await cleanedGeoData(geoData);
});
