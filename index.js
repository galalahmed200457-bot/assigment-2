const path = require("path");
const fs = require("fs");
const os = require("os");
const EventEmitter = require("events");
// 1.
// =====================
function logFileAndDir() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}
// 2.
// =====================
function getFileName(filePath) {
  return path.basename(filePath);
}
// 3.
// =====================
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}
// 4.
// =====================
function getExtension(filePath) {
  return path.extname(filePath);
}
// 5.
// =====================
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}
// 6.
// =====================
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
// 7.
// =====================
function joinSegments(...segments) {
  return path.join(...segments);
}
// 8.
// =====================
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
// 9.
// =====================
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}
// 10.
// =====================
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log(`The ${path.basename(filePath)} is deleted.`);
    }
  });
}
// 11.
// =====================
function createFolderSync(folderPath) {
  fs.mkdirSync(folderPath, { recursive: true });
  console.log("Success");
}
// 12.
// =====================
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
// 13.
// =====================
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
// 14.
// =====================
function readFileSync(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  console.log(`the file content => "${data}"`);
}
// 15.
// =====================
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log("Async write done");
    }
  });
}
// 16.
// =====================
function checkIfExists(targetPath) {
  return fs.existsSync(targetPath);
}
// 17.
// =====================
function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}











