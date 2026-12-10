const path = require("node:path");
const { spawnSync } = require("node:child_process");

const isWindows = process.platform === "win32";
const command = isWindows ? "gradlew.bat" : "./gradlew";
const result = spawnSync(command, ["assembleDebug"], {
  cwd: path.resolve(__dirname, "..", "android"),
  stdio: "inherit",
  shell: isWindows
});

if (result.error) {
  console.error(result.error);
  process.exitCode = 1;
} else {
  process.exitCode = result.status === null ? 1 : result.status;
}
