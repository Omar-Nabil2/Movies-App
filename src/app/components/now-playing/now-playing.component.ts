import { Component, OnInit } from '@angular/core';
import { MoviesService } from 'src/app/core/services/movies.service';

@Component({
  selector: 'app-now-playing',
  templateUrl: './now-playing.component.html',
  styleUrls: ['./now-playing.component.css']
})
export class NowPlayingComponent implements OnInit {
  movies: any[] = [];
  search: string = '';
  pageNumber: number = 1;
  pages: number[] = new Array(10).fill('z').map((ele, index) => index + 1);

  constructor(private _MoviesService: MoviesService) {}

  ngOnInit(): void {
    this.getMovies(1);
  }

  getMovies(page: number): void {
    this.pageNumber = page;
    if (this.search) {
      this.searchApi();
      return;
    }

    this._MoviesService.getTrendingMovies('movie', 'now_playing', this.pageNumber).subscribe({
      next: (response) => {
        this.movies = response.results;
        this.movies.forEach((movie) => movie.type = 'movie');
      }
    });
  }

  searchApi(): void {
    if (this.search) {
      this._MoviesService.getSearchResult('movie', this.search, this.pageNumber).subscribe({
        next: (response) => {
          this.movies = response.results;
          this.movies.forEach((movie) => movie.type = 'movie');
        }
      });
    } else {
      this.getMovies(this.pageNumber);
    }
  }
}
