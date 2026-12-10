const fs = require("node:fs/promises");
const path = require("node:path");
const esbuild = require("esbuild");

const root = path.resolve(__dirname, "..");
const webDir = path.join(root, "www");
const webFiles = [
  "index.html",
  "speedometer.html",
  "app.js",
  "styles.css",
  "manifest.webmanifest",
  "speedbus-icon.svg",
  "stm-routes.json",
  "service-worker.js"
];

async function buildAndroidWebAssets() {
  await fs.rm(webDir, { recursive: true, force: true });
  await fs.mkdir(webDir, { recursive: true });

  for (const file of webFiles) {
    await fs.copyFile(path.join(root, file), path.join(webDir, file));
  }

  const speedometerPath = path.join(webDir, "speedometer.html");
  let html = await fs.readFile(speedometerPath, "utf8");
  const appScript = '<script src="app.js" defer></script>';
  if (!html.includes(appScript)) {
    throw new Error("Could not find the SpeedBus app script in speedometer.html");
  }
  html = html.replace(
    appScript,
    '<script src="native-bridge.js"></script>\n    ' + appScript
  );
  await fs.writeFile(speedometerPath, html);

  await esbuild.build({
    entryPoints: [path.join(root, "native-bridge-entry.js")],
    bundle: true,
    platform: "browser",
    format: "iife",
    target: "es2022",
    outfile: path.join(webDir, "native-bridge.js"),
    legalComments: "none"
  });

  process.stdout.write("Prepared SpeedBus web assets for the Android app.\n");
}

buildAndroidWebAssets().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
