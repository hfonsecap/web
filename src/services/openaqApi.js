const BASE_URL = '/api';

// Tu API Key incrustada directamente en el código fuente
const API_KEY = '8d90f42aeb69b30bde369dbfeba4acdbfa52eaaada34bc5624aa0b7d064b726b'; 

const fetchOptions = {
    method: 'GET',
    headers: {
        'X-API-Key': API_KEY,
        'Content-Type': 'application/json'
    }
};

// 1. Obtener lista de estaciones (Ubicaciones)
export const getLocations = async () => {
    try {
        const response = await fetch(`${BASE_URL}/locations?limit=15`, fetchOptions);
        if (!response.ok) throw new Error('Error al obtener ubicaciones');
        const data = await response.json();
        return data.results || []; 
    } catch (error) {
        console.error("Error en getLocations:", error);
        return [];
    }
};

// 2. Obtener sensores de una ubicación específica
export const getLocationSensors = async (locationId) => {
    try {
        // En OpenAQ v3, buscamos la ubicación exacta y extraemos su arreglo de sensores interno
        const response = await fetch(`${BASE_URL}/locations/${locationId}`, fetchOptions);
        if (!response.ok) throw new Error('Error al obtener sensores');
        const data = await response.json();
        
        // Retornamos los sensores que vienen dentro del resultado
        return data.results[0]?.sensors || [];
    } catch (error) {
        console.error("Error en getLocationSensors:", error);
        return [];
    }
};

// 3. Obtener mediciones de un sensor específico
export const getSensorMeasurements = async (sensorsId) => {
    try {
        // En OpenAQ v3, pedimos las mediciones directamente al ID del sensor
        const response = await fetch(`${BASE_URL}/sensors/${sensorsId}/measurements?limit=15`, fetchOptions);
        if (!response.ok) throw new Error('Error al obtener mediciones');
        const data = await response.json();
        
        return data.results || [];
    } catch (error) {
        console.error("Error en getSensorMeasurements:", error);
        return [];
    }
};