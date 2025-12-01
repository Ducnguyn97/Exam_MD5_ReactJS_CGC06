import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookList from "./components/BookList.tsx";
import AddBook from "./components/AddBook.tsx";
import "./App.css"

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BookList />} />
                <Route path="/add" element={<AddBook />} />
            </Routes>
        </BrowserRouter>
    );
}
