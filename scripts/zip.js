import archiver from "archiver";
import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const output = fs.createWriteStream(path.join(__dirname, "../dist/dist.zip"));
const archive = archiver("zip", {
  zlib: { level: 9 },
});

output.on("close", () => {
  console.log(`Arquivo .zip criado: ${archive.pointer()} bytes`);
});

output.on("end", () => {
  console.log("Fim da criação do arquivo .zip");
});

archive.on("warning", (err) => {
  if (err.code === "ENOENT") {
    console.log("Arquivo não encontrado:", err);
  } else {
    console.error("Erro no archiver:", err);
  }
});

archive.on("error", (err) => {
  throw err;
});

archive.pipe(output);

const distPath = path.join(__dirname, "../dist");
const files = fs.readdirSync(distPath);

files.forEach((file) => {
  const filePath = path.join(distPath, file);
  const stat = fs.statSync(filePath);

  if (stat.isFile()) {
    archive.file(filePath, { name: file });
  } else if (stat.isDirectory()) {
    archive.directory(filePath, file);
  }
});

archive.finalize();
