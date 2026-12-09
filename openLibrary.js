async function searchBooks(searchText, searchType) {
  const search = searchText.trim();

  if (search === "") {
    return [];
  }

  const url = new URL("https://openlibrary.org/search.json");

  if (searchType === "author") {
    url.searchParams.set("author", search);
  } else {
    url.searchParams.set("title", search);
  }

  url.searchParams.set(
    "fields",
    "title,author_name,cover_i,number_of_pages_median",
  );
  url.searchParams.set("limit", "30");

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("The Open Library search did not work.");
  }

  const data = await response.json();

  return data.docs.map((book) => {
    let author = "Unknown author";
    let coverUrl = "";
    let totalPages = 0;

    if (book.author_name) {
      author = book.author_name.join(", ");
    }

    if (book.cover_i) {
      coverUrl = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
    }

    if (book.number_of_pages_median) {
      totalPages = book.number_of_pages_median;
    }

    return {
      title: book.title,
      author: author,
      coverUrl: coverUrl,
      totalPages: totalPages,
    };
  });
}

module.exports = { searchBooks };
