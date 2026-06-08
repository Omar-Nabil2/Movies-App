import { Component, OnInit } from '@angular/core';
import { MoviesService } from 'src/app/core/services/movies.service';

@Component({
  selector: 'app-networks',
  templateUrl: './networks.component.html',
  styleUrls: ['./networks.component.css']
})
export class NetworksComponent implements OnInit {
  providers: any[] = [];
  displayedProviders: any[] = [];
  search: string = '';
  pageNumber: number = 1;
  pageSize: number = 20;
  pages: number[] = new Array(10).fill('z').map((ele, index) => index + 1);

  constructor(private _MoviesService: MoviesService) {}

  ngOnInit(): void {
    this.getProviders();
  }

  getProviders(): void {
    this._MoviesService.getMovieProviders().subscribe({
      next: (response) => {
        this.providers = response.results;
        this.changePage(1);
      }
    });
  }

  changePage(page: number): void {
    this.pageNumber = page;
    const start = (this.pageNumber - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.displayedProviders = this.providers.slice(start, end);
  }
}
