import { Routes } from '@angular/router';
import { ByCapitalPageComponent } from './pages/by-capital-page/by-capital-page.component';
import { CountryLayoutComponent } from './pages/layouts/country-layout/country-layout.component';
import { Component } from '@angular/core';
import { ByCountryPageComponent } from './pages/by-country-page/by-country-page.component';
import { ByRegionPageComponent } from './pages/by-region-page/by-region-page.component';
import { CountryPageComponent } from './pages/country-page/country-page.component';
export const countryRoutes: Routes = [

  {
    path: '',
    component:CountryLayoutComponent,
    children: [
      {
        path: 'by-capital',
        component: ByCapitalPageComponent
      },
      {
        path: 'by-country',
        component: ByCountryPageComponent
      },
      {
        path: 'by-region',
        component: ByRegionPageComponent
      },
      //Dynamic:
      {
        path: 'by/:code',
        component:CountryPageComponent
      },

      // by country page
      //by regio page

      {
        path: '**',
        redirectTo: 'by-capital',
      },

    ]
  },
];

export default countryRoutes;
