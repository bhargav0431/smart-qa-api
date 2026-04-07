import "dotenv/config";
import { insertDocument } from "../models/documentModel.js";
import { getEmbedding } from "../services/embeddingService.js";
import { pool } from "../config/dbconfig.js";

const docs = [
  {
    title: "Refund Policy",
    content: "Refunds are processed within 5-7 business days.",
    tags: ["refund"],
  },
  {
    title: "Shipping Policy",
    content: "Orders are shipped within 2-3 business days.",
    tags: ["shipping"],
  },
  {
    title: "Cancellation Policy",
    content: "Orders can be cancelled within 24 hours.",
    tags: ["cancel"],
  },
];

const seed = async () => {
  try {
    await pool.query("DELETE FROM documents");

    for (const doc of docs) {
      const embedding = await getEmbedding(doc.content);

      await insertDocument({
        ...doc,
        embedding,
      });

      console.log(`Inserted: ${doc.title}`);
    }

    console.log("Seeding completed");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
