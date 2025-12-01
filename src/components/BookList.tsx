import { useEffect, useState } from "react";
import { getBooks, getCategories } from "../api/api";
import type { Book } from "../model/Book.ts";
import type { Category } from "../model/Category.ts";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";

export default function BookList() {
    const [books, setBooks] = useState<Book[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [keyword, setKeyword] = useState("");
    const [categoryId, setCategoryId] = useState("");

    useEffect(() => {
        async function loadData() {
            try {
                const b = await getBooks();
                const c = await getCategories();

                // Sort tăng dần theo số lượng
                b.sort((a: Book, b: Book) => a.quantity - b.quantity);

                setBooks(b);
                setCategories(c);
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu:", error);
                alert("Có lỗi xảy ra khi tải dữ liệu sách");
            }
        }
        loadData();
    }, []);

    // Tìm kiếm gần đúng + theo thể loại + kết hợp
    const filteredBooks = books.filter((b) => {
        // Kiểm tra nếu b.name tồn tại trước khi sử dụng
        const bookName = b.name || "";
        const matchTitle = bookName.toLowerCase().includes(keyword.toLowerCase());
        const matchCategory = categoryId ? b.categoryId === categoryId : true;
        return matchTitle && matchCategory;
    });

    return (
        <div className="container">
            <div className="header">
                <h2 className="title">Thư viện SkyGarden</h2>
                <Link to="/add">
                    <button className="button primary">Thêm mới sách</button>
                </Link>
            </div>

            <SearchBar
                keyword={keyword}
                setKeyword={setKeyword}
                categoryId={categoryId}
                setCategoryId={setCategoryId}
                categories={categories}
            />

            {filteredBooks.length === 0 ? (
                <div className="no-data">
                    <h3>Không có thông tin sách này</h3>
                </div>
            ) : (
                <div className="table-container">
                    <table className="table">
                        <thead>
                        <tr>
                            <th>Mã sách</th>
                            <th>Tên sách</th>
                            <th>Thể loại</th>
                            <th>Ngày nhập</th>
                            <th>Số lượng</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredBooks.map((b) => {
                            const cat = categories.find((c) => c.id === b.categoryId);
                            return (
                                <tr key={b.id}>
                                    <td>{b.id}</td>
                                    <td>{b.name || "N/A"}</td>
                                    <td>{cat?.name || "N/A"}</td>
                                    <td>{b.importDate}</td>
                                    <td className="quantity">{b.quantity}</td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}