import app from "./app";
import { env } from "./config/env";
import prisma from "./config/prisma";

const server = app.listen(Number(env.port), () => {
  console.log(`Servidor corriendo en http://localhost:${env.port}`);
});

process.on("SIGINT", async () => {
  await prisma.$disconnect();
  server.close(() => {
    console.log("Servidor detenido correctamente");
    process.exit(0);
  });
});