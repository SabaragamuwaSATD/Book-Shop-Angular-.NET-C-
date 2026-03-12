import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, FooterComponent],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.scss']
})
export class BookFormComponent implements OnInit {
  books: Book[] = [];
  loading = true;
  saving = false;
  errorMessage = '';
  successMessage = '';
  showForm = false;
  isEditMode = false;
  deleteConfirmId: number | null = null;

  searchQuery = '';
  filteredBooks: Book[] = [];

  currentBook: Book = this.emptyBook();

  genres = ['Novel', 'Translations', "Kids' Stories", 'Non-Fiction', 'Self-Help', 'Biography', 'Science', 'Other'];

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }

  emptyBook(): Book {
    return {
      title: '',
      author: '',
      isbn: '',
      publicationDate: '',
      genre: 'Novel',
      price: undefined,
      availability: 'Available across all branches',
      coverUrl: ''
    };
  }

  loadBooks() {
    this.loading = true;
    this.errorMessage = '';
    this.bookService.getAll().subscribe({
      next: (books) => {
        this.books = books;
        this.applySearch();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to connect to the API. Please ensure the backend is running on http://localhost:5000.';
        this.loading = false;
      }
    });
  }

  applySearch() {
    if (!this.searchQuery.trim()) {
      this.filteredBooks = [...this.books];
    } else {
      const q = this.searchQuery.toLowerCase();
      this.filteredBooks = this.books.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q)
      );
    }
  }

  openAddForm() {
    this.currentBook = this.emptyBook();
    this.isEditMode = false;
    this.showForm = true;
    this.clearMessages();
  }

  openEditForm(book: Book) {
    this.currentBook = { ...book };
    this.isEditMode = true;
    this.showForm = true;
    this.clearMessages();
    setTimeout(() => document.getElementById('form-top')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  cancelForm() {
    this.showForm = false;
    this.currentBook = this.emptyBook();
    this.clearMessages();
  }

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.saving = true;
    this.clearMessages();

    if (this.isEditMode && this.currentBook.id) {
      this.bookService.update(this.currentBook.id, this.currentBook).subscribe({
        next: (updated) => {
          const idx = this.books.findIndex(b => b.id === updated.id);
          if (idx !== -1) this.books[idx] = updated;
          this.applySearch();
          this.saving = false;
          this.showForm = false;
          this.successMessage = `"${updated.title}" updated successfully!`;
          this.clearSuccessAfter(4000);
        },
        error: () => { this.errorMessage = 'Failed to update book.'; this.saving = false; }
      });
    } else {
      this.bookService.create(this.currentBook).subscribe({
        next: (created) => {
          this.books.unshift(created);
          this.applySearch();
          this.saving = false;
          this.showForm = false;
          this.successMessage = `"${created.title}" added successfully!`;
          this.clearSuccessAfter(4000);
        },
        error: () => { this.errorMessage = 'Failed to add book.'; this.saving = false; }
      });
    }
  }

  confirmDelete(id: number) {
    this.deleteConfirmId = id;
  }

  cancelDelete() {
    this.deleteConfirmId = null;
  }

  deleteBook(id: number) {
    this.bookService.delete(id).subscribe({
      next: () => {
        const book = this.books.find(b => b.id === id);
        this.books = this.books.filter(b => b.id !== id);
        this.applySearch();
        this.deleteConfirmId = null;
        this.successMessage = `"${book?.title}" deleted successfully.`;
        this.clearSuccessAfter(3000);
      },
      error: () => { this.errorMessage = 'Failed to delete book.'; this.deleteConfirmId = null; }
    });
  }

  clearMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }

  clearSuccessAfter(ms: number) {
    setTimeout(() => this.successMessage = '', ms);
  }
}
