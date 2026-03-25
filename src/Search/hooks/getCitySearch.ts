import {useQuery} from '@tanstack/react-query';
import {type CityType} from '../types/search.types';
import { getCity } from './asyncFetch/getCity';


interface WeatherGeo {
    city:string;
    state:string;
}

export interface NullGeo {
    city:'...';
    state:null;
}

export type WeatherGeoCombined = WeatherGeo | NullGeo;


const selectGeo =(cityData:CityType):WeatherGeo=>({
    city:cityData.name,
    state:cityData.admin1
})

export const useCitySearch = (search:string)=>{
   return  useQuery<CityType[],Error, WeatherGeo[]>({
        queryKey:[search],
        queryFn:()=>getCity(search),
        select:(data)=> data.map(d=>selectGeo(d)),
        enabled:search.length >3,
   }) 
}