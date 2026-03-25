 import {array} from 'zod';
 import { City } from '../../types/search.types';

const Data = array(City);

export const getCity = async(search:string)=>{
    const urlSearchParams = new URLSearchParams();
    const BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search?';
    urlSearchParams.set('count', '10');
    urlSearchParams.set('name',search);
    urlSearchParams.set('countryCode', 'US');
    const url =`${BASE_URL}${urlSearchParams.toString()}`;

    const resp = await fetch(url);
    const data = await resp.json()

    return Data.parse(data);

}