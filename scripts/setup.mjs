import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";

function run(command, ...args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
if (!existsSync(".env")) {
  const template = readFileSync(".env.example", "utf8");
  writeFileSync(".env", template.replace("BETTER_AUTH_SECRET=", "BETTER_AUTH_SECRET=" +
    randomBytes(32).toString("hex")), { flag: "wx", mode: 0o600 });
}
run("docker", "compose", "up", "-d", "--wait");
run("docker", "compose", "run", "--rm", "bucket");
run("uv", "sync", "--project", "apps/matcher", "--frozen");
for (const task of ["db:migrate", "db:seed"]) {
  run(process.execPath, process.env.npm_execpath, task);
}
console.log("Ready. Start the web app with pnpm dev.");
