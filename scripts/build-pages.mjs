import { spawnSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apiDirectory = path.join(projectRoot, "app", "api");
const parkedApiDirectory = path.join(projectRoot, ".pages-api-backup");

if (existsSync(parkedApiDirectory)) {
  throw new Error(`Refusing to overwrite existing API backup: ${parkedApiDirectory}`);
}

const [repositoryOwner, repositoryName] = process.env.GITHUB_REPOSITORY?.split("/") ?? [];
const defaultBasePath =
  repositoryName && repositoryName !== `${repositoryOwner}.github.io` ? `/${repositoryName}` : "";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? defaultBasePath;
let apiDirectoryParked = false;

try {
  if (existsSync(apiDirectory)) {
    renameSync(apiDirectory, parkedApiDirectory);
    apiDirectoryParked = true;
  }
  const result = spawnSync("yarn", ["build:pages:next"], {
    cwd: projectRoot,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_DEMO_MODE: "true",
    },
  });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  }
} finally {
  if (apiDirectoryParked) {
    renameSync(parkedApiDirectory, apiDirectory);
  }
}
