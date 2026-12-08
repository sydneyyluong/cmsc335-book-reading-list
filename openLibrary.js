async function searchBooks(bookTitle) {
    const title = bookTitle.trim();
    if (!title) {
        return [];
    }

    const url = new URL("https://openlibrary.org/search.json");
    url.searchParams.set("title", title);
    url.searchParams.set("fields", "title,author_name,cover_i");
    url.searchParams.set("limit", "5");

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Open Library search failed (${response.status})`);
    }

    const data = await response.json();

    return data.docs.map(book => ({
        title: book.title,
        author: book.author_name?.join(", ") ?? "",
        coverUrl: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : ""
    }));
}

module.exports = { searchBooks };
