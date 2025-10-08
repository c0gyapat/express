import express from "express";

const app = express();

app.use(express.json());

const books = [{ id: 1, title: "1984", author: "George Orwell" }];

app.get("/books", (req, res) => {
	res.send(books);
});

app.get("/books/:id", (req, res) => {
	const book = books.find((b) => b.id === parseInt(req.params.id));
	res.send(book);
});

app.post("/books", (req, res) => {
	const newBook = {
		id: books.length + 1,
		title: req.body.title,
	};
	books.push(newBook);
	res.status(201).send(newBook);
});

app.listen(5500, () => {
	console.log("Server is running on port 5500");
});
