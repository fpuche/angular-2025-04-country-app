import { Country } from "../interfaces/country.interface";
import { RESTCountry, Eng } from '../interfaces/rest-country.interface';

export class CountryMapper {
  // static RestCountry => Country

  static mapRestCountryToCountry( country: RESTCountry ):Country{
    return {
      cca2: country.cca2,
      flag: country.flag,
      flagSvg: country.flags.svg,
      name: country.translations['spa'].common ?? country.name.common,
      capital: country.capital?.join(','),
      population: country.population,
      translationEnglish: country.name.common,
      translationFrench: country.translations['fra']?.common,
      translationItalian: country.translations['ita']?.common,
      translationJapaneese: country.translations['jpn']?.common,
      translationRussian: country.translations['rus']?.common,
      region: country.region,
    }
  }

  // static RestCountry[] => Country[]
  static mapRestCountryArrayToCountryArray( countries:RESTCountry[] ):Country[]{
    return countries.map( (country)=> this.mapRestCountryToCountry(country));
  }
}
