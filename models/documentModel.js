import { pool } from "../config/dbconfig.js";

export const insertDocument = async (doc) => {
  const query = `
    INSERT INTO documents (title, content, tags, embedding)
    VALUES (?, ?, ?, ?)
  `;
  console.log("Embedding sample:", doc.embedding.slice(0, 5));
  console.log("Type:", typeof doc.embedding);
  await pool.query(query, [doc.title, doc.content, JSON.stringify(doc.tags), JSON.stringify(doc.embedding)]);
};

export const getAllDocuments = async () => {
  const [rows] = await pool.query("SELECT * FROM documents");
  return rows;
};
