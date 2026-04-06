import { useState } from "react";
import books from "../utils/books";

const ProductList = () => {
  const [bookList, setBookList] = useState([...books]);

  const handleAddBook = () => {
    const newBook = {
      id: bookList.length + 1,
      title: "Buku Baru",
      author: "Author baru",
      year: 2026,
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae optio quasi deleniti repellat, quis consequuntur.",
      image: "https://placehold.co/200",
    };
    setBookList((prevList) => [...prevList, newBook]);
  };

  return (
    <div className="bg-body-tertiary py-5" style={{ minHeight: "100vh" }}>
      <section className="text-center container">
        <div className="row">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1
              className="display-4 fw-bold mb-4"
              style={{ letterSpacing: "0.5px" }}
            >
              Best Seller
            </h1>
            <p
              className="lead text-body-secondary"
              style={{ fontSize: "1.1rem", lineHeight: "1.6" }}
            >
              Discover our most popular books and find your next favorite read.
            </p>
          </div>
        </div>
      </section>

      <div className="album pt-4">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
            {bookList.map((book) => (
              <div key={book.id} className="col">
                <div
                  className="card h-100 border-0"
                  style={{
                    boxShadow:
                      "0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.05)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      overflow: "hidden",
                      height: "200px",
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    <img
                      src={book.image}
                      alt={book.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.3s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.05)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />
                  </div>
                  <div
                    className="card-body d-flex flex-column"
                    style={{ padding: "1.5rem" }}
                  >
                    <h2
                      className="card-title mb-2"
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        lineHeight: "1.4",
                      }}
                    >
                      {book.title}
                    </h2>
                    <div
                      className="d-flex justify-content-between mb-2"
                      style={{ fontSize: "0.95rem" }}
                    >
                      <p
                        className="mb-1"
                        style={{ color: "#6c757d", fontWeight: "500" }}
                      >
                        {book.author}
                      </p>
                      <p
                        className="mb-0"
                        style={{ color: "#adb5bd", fontSize: "0.9rem" }}
                      >
                        {book.year}
                      </p>
                    </div>
                    <p
                      className="card-text flex-grow-1 mb-3"
                      style={{
                        fontSize: "0.95rem",
                        lineHeight: "1.5",
                        color: "#495057",
                      }}
                    >
                      {book.description}
                    </p>
                    <div className="d-flex gap-2 mt-auto">
                      <button
                        type="button"
                        className="btn btn-sm flex-grow-1"
                        style={{
                          border: "1.5px solid #6c757d",
                          color: "#6c757d",
                          borderRadius: "6px",
                          fontWeight: "500",
                          transition: "all 0.2s ease",
                          fontSize: "0.9rem",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#e9ecef";
                          e.currentTarget.style.borderColor = "#495057";
                          e.currentTarget.style.color = "#495057";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                          e.currentTarget.style.borderColor = "#6c757d";
                          e.currentTarget.style.color = "#6c757d";
                        }}
                      >
                        View
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm flex-grow-1"
                        style={{
                          border: "1.5px solid #6c757d",
                          color: "white",
                          backgroundColor: "#6c757d",
                          borderRadius: "6px",
                          fontWeight: "500",
                          transition: "all 0.2s ease",
                          fontSize: "0.9rem",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#5a6268";
                          e.currentTarget.style.borderColor = "#5a6268";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "#6c757d";
                          e.currentTarget.style.borderColor = "#6c757d";
                        }}
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="container mt-5 mb-5">
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleAddBook}
              style={{
                padding: "12px 32px",
                fontSize: "1rem",
                fontWeight: "600",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#6c757d",
                color: "white",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
            >
              Tambah Buku
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
