import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Isearchdata, search } from '../../model/model';
import { BusService } from '../../servies/bus/bus.service';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-result',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './search-result.component.html',
  styleUrl: './search-result.component.css'
})
export class SearchResultComponent {

  route = inject(ActivatedRoute);

  busService = inject(BusService);

  searchObj: search = new search();

  searchData: Isearchdata[] = [];

  serchPrice: number = 0;


  constructor() {
    this.route.params.subscribe((res: any) => {
      this.searchObj.fromLocationId = res.from;
      this.searchObj.toLocationId = res.to;
      this.searchObj.date = res.date;
      console.log(res);
      this.SerchBus();

    })
  }

  SerchBus() {
    this.busService.SerchBus(this.searchObj.fromLocationId, this.searchObj.toLocationId, this.searchObj.date).subscribe((res: any) => {
      this.searchData = res;
      console.log(this.searchData);
    })
  }

  get ShorybyPrice() {
    return this.searchData.filter((search) => search.price.toString().includes(this.serchPrice.toString()));
  }

}
