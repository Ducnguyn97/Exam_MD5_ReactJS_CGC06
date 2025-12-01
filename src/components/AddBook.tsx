import { useEffect, useState } from "react";
import { addBook, getCategories } from "../api/api";
import type { Category } from "../model/Category";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
    const [categories, setCategories] = useState<Category[]>([]);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        id: "",
        name: "",
        categoryId: "",
        importDate: "",
        quantity: 0,
    });

    useEffect(() => {
        getCategories().then(setCategories);
    }, []);

    const validate = () => {
        const codeRegex = /^BO-\d{4}$/;

        if (!codeRegex.test(form.id)) {
            alert("Mã sách phải đúng định dạng BO-XXXX");
            return false;
        }

        if (form.name.length > 100) {
            alert("Tên sách không được dài quá 100 ký tự");
            return false;
        }

        // VALIDATE ĐỊNH DẠNG NGÀY
        const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
        if (!dateRegex.test(form.importDate)) {
            alert("Ngày nhập phải đúng định dạng dd/MM/yyyy (ví dụ: 01/12/2024)");
            return false;
        }

        // VALIDATE NGÀY HỢP LỆ
        const [d, m, y] = form.importDate.split("/").map(Number);

        // Kiểm tra ngày tháng có hợp lệ không
        const importTime = new Date(y, m - 1, d);
        const isValidDate =
            importTime.getDate() === d &&
            importTime.getMonth() === m - 1 &&
            importTime.getFullYear() === y;

        if (!isValidDate) {
            alert("Ngày nhập không hợp lệ. Vui lòng kiểm tra lại!");
            return false;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset giờ để so sánh ngày

        if (importTime > today) {
            alert("Ngày nhập không được lớn hơn ngày hiện tại");
            return false;
        }

        if (form.quantity <= 0 || !Number.isInteger(form.quantity)) {
            alert("Số lượng phải là số nguyên > 0");
            return false;
        }

        return true;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        await addBook(form);
        alert("Thêm mới thành công!");
        navigate("/");
    };

    return (
        <div className="container">
            <h2 className="title">Thêm mới sách</h2>

            <div className="form-group">
                <label className="label">Mã sách:</label>
                <input
                    className="input"
                    value={form.id}
                    onChange={(e) => setForm({ ...form, id: e.target.value })}
                    placeholder="BO-0001"
                />
            </div>

            <div className="form-group">
                <label className="label">Tên sách:</label>
                <input
                    className="input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nhập tên sách"
                />
            </div>

            <div className="form-group">
                <label className="label">Thể loại:</label>
                <select
                    className="select"
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                >
                    <option value="">-- Chọn thể loại --</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label className="label">Ngày nhập:</label>
                <input
                    className="input"
                    placeholder="dd/MM/yyyy (ví dụ: 01/12/2024)"
                    value={form.importDate}
                    onChange={(e) => setForm({ ...form, importDate: e.target.value })}
                />
            </div>

            <div className="form-group">
                <label className="label">Số lượng:</label>
                <input
                    className="input"
                    type="number"
                    value={form.quantity}
                    onChange={(e) =>
                        setForm({ ...form, quantity: Number(e.target.value) })
                    }
                    min="1"
                />
            </div>

            <button className="button primary" onClick={handleSubmit}>
                Thêm sách
            </button>
        </div>
    );
}