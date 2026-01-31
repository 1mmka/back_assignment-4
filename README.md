# Book & Commentary Management System

A RESTful API built with **Node.js**, **Express**, and **MongoDB**. This project implements **MVC architecture**, **JWT Authentication**, and **Role-Based Access Control (RBAC)**.

---

## Core Objects

The system revolves around two main data entities:

### 1. Book Object
Represents the library's collection.
- **Fields:** `name`, `author`, `genre`.
- **Access:** Anyone can view books, but only **Admins** can create or delete them.

### 2. Comment Object
Represents user feedback on specific books.
- **Fields:** `content`, `book` (ref), `user` (ref).
- **Access:** Users must be **Authenticated** to post comments. Comments are linked to the specific book via URL parameters and the user via their JWT token.

---

## Role Handling (RBAC)

Access is managed through two custom middleware functions:

* **`protect`**: Verifies the **JWT Token** provided in the `Authorization: Bearer <token>` header. It decodes the user's ID and role, attaching them to the `req.user`.
* **`adminOnly`**: Checks the `req.user.role`. If the role is not `admin`, access is denied with a `403 Forbidden` status.

| Route | Method | Access | Middleware |
| :--- | :--- | :--- | :--- |
| `/api/auth` | POST | Public | Register/Login |
| `/api/books` | GET | Public | None |
| `/api/books` | POST | **Admin Only** | `protect`, `adminOnly` |
| `/api/books/:id/comments` | POST | **User/Admin** | `protect` |

---

## Setup Instructions

### 1. What you need before start
- [Node.js](https://nodejs.org/) installed.
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or local MongoDB.

### 2. Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   

---

## Screenshots

### 1. Trying to create a book as a regular user
![img.png](images/img.png)

### 2. Trying to create a book as a admin
![img.png](images/img2.png)