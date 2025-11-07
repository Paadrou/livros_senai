import express from "express"
import { db } from "../config/db.js";

export const livroRouter = express()

livroRouter.get("/livro", async (req, res) => {
    const [results] = await db.query("SELECT * FROM livro");
    res.send(results);
});

livroRouter.get("/livro/:id", async (req, res) => {
    const {id} = req.params
    const [results] = await db.query("SELECT * FROM livro WHERE id_livro=?", id);
    res.send(results);
});



livroRouter.post("/livro", async (req, res) => {
    try {
        const { body } = req
        const [results] = await db.query("INSERT INTO livro(titulo, autor, ano_publicacao, isbn, disponivel) VALUES(?,?,?,?,?)", [
            body.titulo, body.autor, body.ano_publicacao, body.isbn, body.disponivel
        ])

        const [livroCriado] = await db.query(
            "Select * from livro WHERE id_livro=?",
            results.insertId
        );

        return res.status(201).json(livroCriado);
    } catch (error) {
        console.log(error);
    }
})

livroRouter.delete("/livro/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [results] = await db.query(
            "DELETE FROM livro WHERE id_livro=?",
            id
        );
        res.status(200).json("Livro deletado!", results);
    } catch (error) {
        console.log(error);
    }
});

livroRouter.put("/livro/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { body } = req;
      const [results] = await pool.query(
        "UPDATE livro SET titulo = ?, autor=?, ano_publicacao=?, isbn=?, disponivel=? WHERE id_livro = ?; ",
        [ body.titulo, body.autor, body.ano_publicacao, body.isbn, body.disponivel, id]
      );
      res.status(200).send("Livro atualizado", results);
    } catch (error) {
      console.log(error);
    }
  });