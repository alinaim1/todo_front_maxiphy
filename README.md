# Maxiphy ToDo List

A full-featured ToDo List web application built with **Next.js**, **TypeScript**, and **Tailwind CSS**.  
Designed for productivity, user experience, and modern best practices.

---

## ✨ Features

- **User Authentication:** Register, login, profile management, password update, and account deletion.
- **JWT Security:** All API requests are authenticated using JWT tokens.
- **ToDo CRUD:** Create, edit, delete, and mark tasks as complete/incomplete.
- **Priority & Due Date:** Tasks have priority (Low/Medium/High) and due date fields.
- **Smart Sorting:** Incomplete tasks always show first, then sorted by date and priority.
- **Filtering & Pagination:** Filter todos by title, description, priority, status, and date. Paginate results.
- **Responsive UI:** Mobile-friendly, clean design with cards, modals, and floating buttons.
- **Modern UX:** Friendly modal for add/edit, grouped todos by date, color-coded priorities, and overdue highlighting.
- **Customizable:** Easily extendable for more features.

---

## 🚀 Getting Started

1. **Clone the repo:**
   ```bash
   git clone https://github.com/yourusername/maxiphy-todo.git
   cd maxiphy-todo
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env.local` and set your backend API URL:
     ```
     NEXT_PUBLIC_SERVER_URL=http://localhost:3000
     ```

4. **Add your logo:**
   - Place your logo image in the `public/` folder (e.g. `public/logo.png`).

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   - Visit [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Project Structure

- `src/app/page.tsx` — Main ToDo list page (CRUD, filter, pagination)
- `src/app/auth/profile/page.tsx` — User profile management
- `src/app/components/TodoItem.tsx` — Card component for each todo
- `src/app/components/TodoList.tsx` — List and grouping logic
- `src/actions/todo.ts` — API actions for todos
- `src/actions/auth.ts` — API actions for authentication
- `public/` — Static assets (logo, images)
- `src/app/globals.css` — Global and custom styles

---



## 💡 Why Maxiphy ToDo?

- **Real-world features:** JWT, validation, error handling, sorting, filtering, pagination.
- **Modern stack:** Next.js App Router, React hooks, Tailwind CSS, TypeScript.
- **Clean code:** Modular, readable, and easy to extend.
- **Great UX:** Friendly modals, floating buttons, grouped cards, color-coded priorities.

---

## 📄 How to Use

- **Register/Login:** Create an account and log in.
- **Add Task:** Click "Add Task" (top center) to create a new todo.
- **Edit/Delete:** Use the edit and delete icons on each card.
- **Mark Complete:** Click "Mark Complete" to finish a task (cannot be unchecked).
- **Filter/Paginate:** Switch to "Filtered/Paginated" view for advanced filtering and pagination.
- **Profile:** Edit your name/password or delete your account from the profile page.

---

## 📬 Contact

For questions or feedback, reach out at [aliiiinaaiim@gmail.com](mailto:aliiiinaaiim@gmail.com).

---

## 🏆 About Me

I built this project to demonstrate my skills in full-stack web development, modern React, and UI/UX best practices.  
I am passionate about building scalable, maintainable, and user-friendly applications.

---

**Thank you for reviewing my project!**