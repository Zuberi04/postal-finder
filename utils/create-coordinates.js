import { geoCoder } from "../services/geoData";
import geolib from 'geolib';


export async function createCoordinates(address) {
    try {
        const coordinates = await geoCoder.geocode(address);
        if (!coordinates || coordinates <= 0) {
            const error = new Error('Invalid address passed or no coordinates provided!: \n');
            throw error;
        }
        const lat = coordinates[0].latitude;
        const lon = coordinates[0].longitudes;
        const addr = coordinates[0].formattedAddress;
        //check to see if any returned as an empty string
        console.log('Address and coordinates received:\n', 
            lat, '\n', 
            lon, '\n', 
            addr
        );

        return {lat: lat, lon: lon, address: addr};
    } catch (error) {
        throw error;
    }
};

export async function calculateTheNearestPositions() {
    try {
        const {lat, lon, address} = await createCoordinates();
    }catch (error) {
        throw error;
    }
}