import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-country.interface';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import { CountryMapper } from '../mapper/country.mapper';
import { Country } from '../interfaces/country.interface';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);

  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  searchByCapital( query:string ): Observable<Country[]>{
    query = query.toLocaleLowerCase();

    if( this.queryCacheCapital.has(query) ){
      return of(this.queryCacheCapital.get(query) ?? []);
    }

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${ query }`
    ).pipe(
      map( (countries) => CountryMapper.mapRestCountryArrayToCountryArray(countries)),
      tap( countries => this.queryCacheCapital.set(query, countries)),
      catchError(error =>{
        console.log( 'Error fetching', error );
        return throwError( ()=> new Error(`No hay resultados de países con esa query: ${query}`) );
      })
    );
  }
 // Pais

 searchByCountry( query:string ){

   const url = `${API_URL}/name/${ query }`
   query = query.toLocaleLowerCase();

   if( this.queryCacheCountry.has(query) ){
    return of(this.queryCacheCountry.get(query) ?? []);
  }

   return this.http.get<RESTCountry[]>(url
   ).pipe(
     map( (countries) => CountryMapper.mapRestCountryArrayToCountryArray(countries)),
     tap( countries => this.queryCacheCountry.set(query, countries) ),
     delay(2000),
     catchError(error =>{
       console.log( 'Error fetching', error );
       return throwError( ()=> new Error(`No hay resultados de países con esa query: ${query}`) );
     })
   );
 }

 searchCountryByAlphaCode( code:string ){

  const url = `${API_URL}/alpha/${ code }`

  return this.http.get<RESTCountry[]>(url
  ).pipe(
    map( (resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
    map( countries => countries.at(0) ),
    catchError(error =>{
      console.log( 'Error fetching', error );

      return throwError(
        ()=> new Error(`No hay resultados de países con ese código: ${code}`) );
    })
  );
}

searchByRegion( region:Region ){

  const url = `${API_URL}/region/${ region }`

  if( this.queryCacheRegion.has(region) ){
   return of(this.queryCacheRegion.get(region) ?? []);
 }

  return this.http.get<RESTCountry[]>(url
  ).pipe(
    map( (resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
    tap( countries => this.queryCacheCountry.set(region, countries) ),
    catchError(error =>{
      console.log( 'Error fetching', error );
      return throwError( ()=> new Error(`No hay resultados de países con esa región: ${region}`) );
    })
  );
}




}
