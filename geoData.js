import NodeGeocoder from 'node-geocoder';
import geolib from 'geolib';

//geo-coding options for service wrapper
const options = {
    provider: 'openstreetmap',
    httpAdapter: 'https',
    apiKey: null,
    formatter: null,
};

//geo-coding service wrapper
export const geoCoder = NodeGeocoder(options);

export async function cleanedGeoData(geoData) {
    try {
        const geoLocation = geoData.replace(/[<>{}[\]]/g, '');
        let trimGeo = geoLocation.trim();
        trimGeo = trimGeo.replace(/\s+/g, ' ');
        console.log('Valid geo location input: \n', trimGeo); //Debug check 

        return { geo: trimGeo };
    } catch (error) {
        throw error;
    }
};

async function processGeoLocation(trimGeo) {
    try {
        let address = null;
        const regex = /^(-?\d+\.?\d*)\s*[, ]\s*(-?\d+\.?\d*)$/;
        let geoLocation = await cleanedGeoData();

        if (!geoLocation.geo) {
            const error = new Error('Geo location not passed due to unexpected error!')
            throw error;
        }
        const geoLoc = geoLocation.geo;
        if (geoLoc.includes(', ')) {
            address = geoLoc.split(', ');
            console.log('Address received: \n', address);
            return {address: address};
        }
        const coordinates = geoLoc;
        console.log('Location received: \n', coordinates); //debug if coord's received
        //Checks if the coordinates given match 
        const coordMatch = coordinates[0].match(regex);
        if (!coordMatch) {
            const error = new Error('Invalid coordinates passed!: \n');
            throw error;
        }
        const lat = parseFloat(coordMatch[0]); //latitude
        const lon = parseFloat(coordMatch[0]); //longitude
        return {lat: lat, lon: lon};
    } catch (error) {
        throw error;
    }
};

async function reverseCoordinates() {
    try {
        const coordinates = await processGeoLocation();
        if (!coordinates) {
            const error = new Error('No coordinates passed due to unexpected error!: \n');
            throw error;
        }
        if (coordinates.address) {
            const address = coordinates.address;
            const result = await findPostalAddress(address);
            if (!result) {
                const error = new Error('No postal address provided for the Address');
                throw error;
            }
            console.log('Postal address rec:', result); //check the result sent
            return result;
        }
        const {lat, lon} = coordinates;
        const address = await geoCoder.reverse(lat, lon);
        if (!address || address <= 0) {
            const error = new Error('Invalid or empty address received!: \n');
            throw error;
        }
        const formatAddress = address[0].formattedAddress;
        console.log('Formatted address: \n', formatAddress);
        
        //call find postal code for address
        const result = await findPostalAddress(formatAddress);
        if (!result) {
            const error = new Error('No postal address found for the reversed coordinates: \n');
            throw error;
        }
        console.log('Postal address received from coordinates: \n', result);
        return result;
        
    } catch (error) {
        throw error;
    }
};