const API_URL = "http://localhost:3000";

export async function getBooks() {
    const res = await fetch(`${API_URL}/books`);
    return res.json();
}

export async function getCategories() {
    const res = await fetch(`${API_URL}/categories`);
    return res.json();
}

export async function addBook(book: any) {
    const res = await fetch(`${API_URL}/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
    });
    return res.json();
}
