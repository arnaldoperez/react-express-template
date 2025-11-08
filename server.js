import Express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import api from "./src/api/index.js";

function staticSite() {
  const fronentdApp = Express();
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const frontendBuildPath = path.resolve(__dirname, "dist");
  fronentdApp.use("/", Express.static(frontendBuildPath));
  return fronentdApp;
}

const app = Express();
app.use(cors());

app.use("/api", api);

app.use(staticSite);

app.listen(8000, () => console.log("Listening on port 8000"));
