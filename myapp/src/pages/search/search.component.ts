import { Component, inject } from '@angular/core';
import { ILocation, search } from '../../model/model';
import { BusService } from '../../servies/bus/bus.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {

  locationList: any[] = [];

  searchObj: search = new search();

  busService = inject(BusService);

  router = inject(Router);

  ngOnInit() {
    this.GetBusLocation();
  }

  GetBusLocation() {
    this.busService.GetBusLocation().subscribe((res: any) => {
      this.locationList = res;
    })
  }

  Search() {
    if (this.searchObj.fromLocationId == "" && this.searchObj.toLocationId == "" && this.searchObj.date == "") {
      alert("please fill the Journey Infromation");
    }

    else {
      this.router.navigate(['/search-result', this.searchObj.fromLocationId, this.searchObj.toLocationId, this.searchObj.date]);
    }
  }

}
