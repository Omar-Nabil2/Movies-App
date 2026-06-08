import { Component, OnInit } from '@angular/core';
import { MoviesService } from 'src/app/core/services/movies.service';

@Component({
  selector: 'app-people',
  templateUrl: './people.component.html',
  styleUrls: ['./people.component.css']
})
export class PeopleComponent implements OnInit {
  people: any[] = [];
  search: string = '';
  pageNumber: number = 1;
  pages: number[] = new Array(10).fill('z').map((ele, index) => index + 1);

  constructor(private _MoviesService: MoviesService) {}

  ngOnInit(): void {
    this.getPeople(1);
  }

  getPeople(page: number): void {
    this.pageNumber = page;
    this._MoviesService.getPopularPeople(this.pageNumber).subscribe({
      next: (response) => {
        this.people = response.results;
      }
    });
  }

}
