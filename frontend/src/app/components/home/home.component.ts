import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, NavbarComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredBooks: Book[] = [];
  searchQuery = '';

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.bookService.getAll().subscribe(books => {
      this.featuredBooks = books.slice(0, 4);
    });
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(this.searchQuery)}`;
    }
  }

  getBookColor(index: number): string {
    const colors = ['#8B1A1A','#1A3A5C','#2D5A27','#6B4226','#4A1A6B','#1A4A4A','#5A3A1A','#3A1A3A'];
    return colors[(index - 1) % colors.length];
  }
}
