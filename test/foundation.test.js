const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

test("project foundation exposes a React TypeScript frontend and FastAPI backend", () => {
  const packageJson = JSON.parse(read("package.json"));

  assert.equal(packageJson.scripts.dev, "next dev");
  assert.equal(packageJson.scripts.build, "next build");
  assert.equal(packageJson.scripts.start, "next start");
  assert.ok(packageJson.dependencies.next);
  assert.ok(packageJson.dependencies.react);
  assert.ok(packageJson.dependencies["react-dom"]);
  assert.ok(packageJson.devDependencies.typescript);
  assert.ok(packageJson.devDependencies.tailwindcss);
  assert.ok(fs.existsSync(path.join(root, "app", "layout.tsx")));
  assert.ok(fs.existsSync(path.join(root, "app", "page.tsx")));
  assert.ok(fs.existsSync(path.join(root, "app", "globals.css")));
  assert.ok(fs.existsSync(path.join(root, "tailwind.config.ts")));
  assert.ok(fs.existsSync(path.join(root, "tsconfig.json")));
  assert.ok(fs.existsSync(path.join(root, "backend", "app", "main.py")));
  assert.ok(fs.existsSync(path.join(root, "backend", "app", "models.py")));
  assert.ok(fs.existsSync(path.join(root, "backend", "requirements.txt")));

  const requirements = read("backend/requirements.txt");
  assert.match(requirements, /^fastapi\b/m);
  assert.match(requirements, /^pydantic\b/m);
});

test("project foundation ignores generated and local-only files", () => {
  const ignoredPatterns = read(".gitignore")
    .split(/\r?\n/)
    .filter(Boolean);

  for (const pattern of ["node_modules", ".next", ".env*.local"]) {
    assert.ok(
      ignoredPatterns.includes(pattern) || ignoredPatterns.includes(`${pattern}/`),
      `missing ${pattern} from .gitignore`,
    );
  }
});

test("browser storage client setup is reusable and avoids server database dependencies", () => {
  const packageJson = JSON.parse(read("package.json"));
  const storageModule = read("lib/storage.ts");

  assert.equal(packageJson.dependencies["@prisma/client"], undefined);
  assert.equal(packageJson.devDependencies.prisma, undefined);
  assert.equal(packageJson.scripts["prisma:generate"], undefined);
  assert.match(storageModule, /localStorage/);
  assert.match(storageModule, /export\s+const\s+storageClient/);
  assert.match(storageModule, /STORAGE_SCHEMA_VERSION/);
  assert.doesNotMatch(storageModule, /PrismaClient/);
});

test("schema definition includes the approved localStorage data model", () => {
  const schema = read("lib/schema.ts");
  const backendModels = read("backend/app/models.py");
  const models = [
    "Message",
    "ChatHistory",
    "ApiRequest",
    "ApiResponse",
    "UserSettings",
  ];

  for (const model of models) {
    assert.match(schema, new RegExp(`export\\s+(interface|type)\\s+${model}\\b`));
    assert.match(backendModels, new RegExp(`class\\s+${model}\\(BaseModel\\):`));
  }

  assert.match(schema, /messages:\s*Message\[\]/);
  assert.match(schema, /requests:\s*ApiRequest\[\]/);
  assert.match(schema, /responses:\s*ApiResponse\[\]/);
  assert.match(schema, /settings:\s*UserSettings/);
  assert.doesNotMatch(schema, /Prisma/);
});
