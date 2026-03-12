import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.scss']
})
export class BookListComponent implements OnInit {
  allBooks: Book[] = [];
  filteredBooks: Book[] = [];
  searchQuery = '';
  selectedGenre = 'All';
  genres = ['All', 'Novel', 'Translations', "Kids' Stories"];
  loading = true;
  errorMessage = '';

  constructor(private bookService: BookService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.searchQuery = params['search'];
      }
    });
    this.loadBooks();
  }

  loadBooks() {
    this.loading = true;
    this.bookService.getAll().subscribe({
      next: (books) => {
        this.allBooks = books;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to connect to the server. Please ensure the backend is running on http://localhost:5000.';
        this.loading = false;
      }
    });
  }

  applyFilters() {
    this.filteredBooks = this.allBooks.filter(book => {
      const matchesGenre = this.selectedGenre === 'All' || book.genre === this.selectedGenre;
      const matchesSearch = !this.searchQuery ||
        book.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        (book.isbn && book.isbn.includes(this.searchQuery));
      return matchesGenre && matchesSearch;
    });
  }

  selectGenre(genre: string) {
    this.selectedGenre = genre;
    this.applyFilters();
  }

  onSearch() {
    this.applyFilters();
  }
}
