using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using System.Collections.Generic;
using System.Linq;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddSingleton<BookRepository>();
builder.Services.AddEndpointsApiExplorer();

var app = builder.Build();

app.UseCors("AllowAngular");

// Seed initial data
var repo = app.Services.GetRequiredService<BookRepository>();
repo.Seed();

// GET all books
app.MapGet("/api/books", (BookRepository repo) =>
    Results.Ok(repo.GetAll()));

// GET book by id
app.MapGet("/api/books/{id:int}", (int id, BookRepository repo) =>
{
    var book = repo.GetById(id);
    return book is not null ? Results.Ok(book) : Results.NotFound();
});

// POST create book
app.MapPost("/api/books", (Book book, BookRepository repo) =>
{
    var created = repo.Add(book);
    return Results.Created($"/api/books/{created.Id}", created);
});

// PUT update book
app.MapPut("/api/books/{id:int}", (int id, Book book, BookRepository repo) =>
{
    var updated = repo.Update(id, book);
    return updated is not null ? Results.Ok(updated) : Results.NotFound();
});

// DELETE book
app.MapDelete("/api/books/{id:int}", (int id, BookRepository repo) =>
{
    var deleted = repo.Delete(id);
    return deleted ? Results.NoContent() : Results.NotFound();
});

app.Run("http://localhost:5000");

// --- Models ---
public class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public string Isbn { get; set; } = string.Empty;
    public string PublicationDate { get; set; } = string.Empty;
    public string? Genre { get; set; }
    public string? CoverUrl { get; set; }
    public decimal? Price { get; set; }
    public string? Availability { get; set; }
}

// --- Repository (In-Memory) ---
public class BookRepository
{
    private readonly List<Book> _books = new();
    private int _nextId = 1;

    public void Seed()
    {
        _books.AddRange(new[]
        {
            new Book { Id = _nextId++, Title = "Thunmanhandiya", Author = "Mahagamasekara", Isbn = "978-955-000-001-1", PublicationDate = "1970-01-01", Genre = "Novel", Price = 700, Availability = "Available across all branches", CoverUrl = "https://www.figma.com/api/mcp/asset/1076dc04-b01b-43f8-bbdb-ac951ae2edcc" },
            new Book { Id = _nextId++, Title = "Manikkawatha", Author = "Mahinda Prasad Masimbula", Isbn = "978-955-000-002-2", PublicationDate = "1985-06-15", Genre = "Novel", Price = 900, Availability = "Available across all branches", CoverUrl = "https://www.figma.com/api/mcp/asset/8246da11-c5c3-429c-9d73-3ed193322e8d" },
            new Book { Id = _nextId++, Title = "Nectar in a Sieve", Author = "Kamala Markandaya", Isbn = "978-955-000-003-3", PublicationDate = "1954-01-01", Genre = "Translations", Price = 990, Availability = "Available in Colombo Branch Only", CoverUrl = "https://www.figma.com/api/mcp/asset/8994a22d-cbb5-473d-a0f0-69905a095415" },
            new Book { Id = _nextId++, Title = "The Book Thief", Author = "Markus Zusak", Isbn = "978-955-000-004-4", PublicationDate = "2005-03-14", Genre = "Novel", Price = 1200, Availability = "Available in Colombo Branch Only", CoverUrl = "https://www.figma.com/api/mcp/asset/d4be738c-9876-4018-8e28-be1874f47848" },
            new Book { Id = _nextId++, Title = "Gamperaliya", Author = "Martin Wickramasinghe", Isbn = "978-955-000-005-5", PublicationDate = "1944-01-01", Genre = "Novel", Price = 850, Availability = "Available across all branches", CoverUrl = "https://www.figma.com/api/mcp/asset/8246da11-c5c3-429c-9d73-3ed193322e8d" },
            new Book { Id = _nextId++, Title = "Adaraneeya Victoria", Author = "Mohan Raj Madawala", Isbn = "978-955-000-006-6", PublicationDate = "2001-09-20", Genre = "Novel", Price = 750, Availability = "Available across all branches", CoverUrl = "https://www.figma.com/api/mcp/asset/1076dc04-b01b-43f8-bbdb-ac951ae2edcc" },
        });
    }

    public IEnumerable<Book> GetAll() => _books.ToList();
    public Book? GetById(int id) => _books.FirstOrDefault(b => b.Id == id);

    public Book Add(Book book)
    {
        book.Id = _nextId++;
        _books.Add(book);
        return book;
    }

    public Book? Update(int id, Book updated)
    {
        var existing = _books.FirstOrDefault(b => b.Id == id);
        if (existing is null) return null;
        existing.Title = updated.Title;
        existing.Author = updated.Author;
        existing.Isbn = updated.Isbn;
        existing.PublicationDate = updated.PublicationDate;
        existing.Genre = updated.Genre;
        existing.CoverUrl = updated.CoverUrl;
        existing.Price = updated.Price;
        existing.Availability = updated.Availability;
        return existing;
    }

    public bool Delete(int id)
    {
        var book = _books.FirstOrDefault(b => b.Id == id);
        if (book is null) return false;
        _books.Remove(book);
        return true;
    }
}
