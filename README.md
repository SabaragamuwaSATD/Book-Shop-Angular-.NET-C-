# 📚 Neth BookPoint — Book Management Web App

A full-stack Book Management Application built with **Angular 17** (frontend) and **ASP.NET Core 8** (backend), faithfully implementing the Figma design at `Book Store Web App (Community)`.

---

## 🏗️ Project Structure

```
bookstore/
├── backend/                  # ASP.NET Core 8 Web API
│   ├── Program.cs            # All API logic, Book model & in-memory repository
│   └── BookStoreApi.csproj   # Project file
│
└── frontend/                 # Angular 17 Application
    ├── src/
    │   ├── app/
    │   │   ├── models/
    │   │   │   └── book.model.ts          # Book interface
    │   │   ├── services/
    │   │   │   └── book.service.ts        # HTTP service (CRUD)
    │   │   ├── components/
    │   │   │   ├── navbar/                # Navigation bar
    │   │   │   ├── footer/                # Footer
    │   │   │   ├── home/                  # Home page
    │   │   │   ├── book-list/             # Shop / Browse page
    │   │   │   └── book-form/             # Manage Books (CRUD)
    │   │   ├── app.routes.ts              # Angular routes
    │   │   ├── app.config.ts              # App config
    │   │   └── app.component.ts           # Root component
    │   ├── environments/
    │   │   └── environment.ts             # API URL config
    │   ├── styles.scss                    # Global styles (Bona Nova font)
    │   ├── index.html
    │   └── main.ts
    ├── angular.json
    ├── package.json
    ├── proxy.conf.json
    └── tsconfig.json
```

---

## 🚀 How to Run

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/) + npm
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`

---

### 1️⃣ Start the Backend (ASP.NET Core)

```bash
cd backend
dotnet run
```

The API starts at **http://localhost:5000**

**API Endpoints:**
| Method | Endpoint            | Description         |
|--------|---------------------|---------------------|
| GET    | /api/books          | Get all books       |
| GET    | /api/books/{id}     | Get book by ID      |
| POST   | /api/books          | Create new book     |
| PUT    | /api/books/{id}     | Update book by ID   |
| DELETE | /api/books/{id}     | Delete book by ID   |

---

### 2️⃣ Start the Frontend (Angular)

```bash
cd frontend
npm install
ng serve
```

Open **http://localhost:4200** in your browser.

---

## 📐 Book Model

```csharp
public class Book {
    public int Id { get; set; }
    public string Title { get; set; }       // Required
    public string Author { get; set; }      // Required
    public string Isbn { get; set; }        // Required
    public string PublicationDate { get; set; } // Required
    public string? Genre { get; set; }
    public string? CoverUrl { get; set; }
    public decimal? Price { get; set; }
    public string? Availability { get; set; }
}
```

---

## 🎨 Design

- **Font:** Bona Nova (Google Fonts) — matches Figma design
- **Colors:** `#CC9600` (gold), `#1a1208` (dark), `#4b330b` (brown)
- **Theme:** Dark bookstore aesthetic with gold accents

### Pages
| Route      | Description                                      |
|------------|--------------------------------------------------|
| `/`        | Home — hero, featured books, promo section       |
| `/shop`    | Browse all books with genre filters & search     |
| `/manage`  | Admin CRUD — Add, Edit, Delete books with table  |

---

## ✅ Features

- ✅ View all books (Home + Shop pages)
- ✅ Genre filter (All / Novel / Translations / Kids' Stories)
- ✅ Live search by title, author, or ISBN
- ✅ Add new book with validation
- ✅ Edit existing book
- ✅ Delete book with confirmation prompt
- ✅ In-memory data store with 6 seeded books
- ✅ CORS configured for local development
- ✅ Responsive design
- ✅ Loading / error / empty states
- ✅ Matches Figma community design

---

## 📋 Assignment Checklist

- [x] Angular frontend with components
- [x] RESTful ASP.NET C# backend
- [x] CRUD operations (Create, Read, Update, Delete)
- [x] Book model: `id`, `title`, `author`, `isbn`, `publicationDate`
- [x] In-memory list storage
- [x] Add, view, edit, delete UI
- [x] Technologies: HTML, CSS, JavaScript, Angular, ASP.NET, C#
