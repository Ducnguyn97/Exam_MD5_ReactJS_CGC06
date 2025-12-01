import type { Category } from "../model/Category";

interface Props {
    keyword: string;
    setKeyword: (v: string) => void;
    categoryId: string;
    setCategoryId: (v: string) => void;
    categories: Category[];
}

export default function SearchBar({
                                      keyword,
                                      setKeyword,
                                      categoryId,
                                      setCategoryId,
                                      categories,
                                  }: Props) {
    return (
        <div className="search-bar">
            <input
                className="search-input"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Tìm kiếm theo tên sách..."
            />

            <select
                className="search-select"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
            >
                <option value="">-- Tất cả thể loại --</option>
                {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                ))}
            </select>
        </div>
    );
}