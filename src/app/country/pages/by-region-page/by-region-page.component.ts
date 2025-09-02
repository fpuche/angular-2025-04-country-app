import { Component, inject, linkedSignal, signal } from '@angular/core';
import { ListComponent } from "../../components/list/list.component";
import { rxResource } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { Region } from '../../interfaces/region.type';
import { ActivatedRoute, Router } from '@angular/router';

function validateQueryParam( queryParam:string ):Region{
  queryParam = queryParam.toLowerCase();
  const validRegions: Record<string, Region> = {
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Europe',
    'antarctic': 'Antarctic',
  }

  return validRegions[queryParam] ?? 'Europe';

}

@Component({
  selector: 'app-by-region-page',
  imports: [ListComponent],
  templateUrl: './by-region-page.component.html',
})
export class ByRegionPageComponent {

  regionService = inject(CountryService);

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];


  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('region') ?? '';


  selectedRegion = linkedSignal<Region>(()=>validateQueryParam(this.queryParam));


  selectRegion( region:Region ){
    this.selectedRegion.set(region);
  }

  countryResource= rxResource({
    request: ()=>({ region: this.selectedRegion() }),
    loader: ({ request })=>{
      if(!request.region) return of([]);
      this.router.navigate(['/country/by-region'], {
        queryParams: {
          region: request.region,
        }
      })
      return this.regionService.searchByRegion(request.region)

    }
  })



 }
