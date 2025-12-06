const path = require("path");
const fs = require("fs")
const EventEmitter = require("events");
const emitter = new EventEmitter();
const os = require("os");



// 1. Write a function that logs the current file path and directory.

// function logCurrentPath() {
//   console.log(__filename);
//   console.log(__dirname);
// }
// logCurrentPath();

// 2. Write a function that takes a file path and returns its file name.

// const getFileName = (filePath) => path.basename(filePath);
// console.log(getFileName("/user/files/mahmoud.pdf"));

// 3. Write a function that builds a path from an object

// const buildPath = (fileObj) => path.format(fileObj);
// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4. Write a function that returns the file extension from a given file path.

// const getFileExtension = (filePath) => path.extname(filePath);
// console.log(getFileExtension("/docs/read.pdf")); 

// 5. Write a function that parses a given path and returns its name and ext.

// const parseFilePath = (filePath) => {
//   const { name, ext } = path.parse(filePath);
//   return { Name: name, Ext: ext };
// };
// console.log(parseFilePath("/home/app/index.js"));

// 6. Write a function that checks whether a given path is absolute.

// const isAbsolutePath = (filePath) => path.isAbsolute(filePath);
// console.log(isAbsolutePath("/home/user/file.txt")); 
// console.log(isAbsolutePath("user\file.txt")); 

// 7. Write a function that joins multiple segments

// const joinSegments = (...segments) => path.join(...segments);
// console.log(joinSegments("user", "files", "mahmoud.pdf"));

// 8. Write a function that resolves a relative path to an absolute one.

// const resolvePath = (relativePath) => path.resolve(relativePath);
// console.log(resolvePath("./user/files/mahmoud.pdf"));
// console.log(resolvePath("/user/files/mahmoud.pdf"));

// 9. Write a function that joins two paths.

// const joinPaths = (path1, path2) => path.join(path1, path2);
// console.log(joinPaths("/user", "files/mahmoud.pdf"));

// 10. Write a function that deletes a file asynchronously.

// const deleteFile = (filePath) => {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.error(`Error deleting file: ${err.message}`);
//       return;
//     }
//     console.log(`The file ${filePath} is deleted.`);
//   });
// };
// deleteFile("/path/to/file.txt");

// 11. Write a function that creates a folder synchronously.

// const createFolder = (folderPath) => {
//   try {
//     fs.mkdirSync(folderPath);
//     console.log("Successfully created folder");
//   } catch (err) {
//     console.error(`Error creating folder: ${err.message}`);
//   }
// };
// createFolder("./folder");

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.

// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });
// emitter.emit("start");

// 13. Emit a custom "login" event with a username parameter.

// emitter.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });
// emitter.emit("login", "Ahmed");

// 14. Read a file synchronously and log its contents. 

// const readFileSyncLog = (filePath) => {
//   try {
//     const data = fs.readFileSync(filePath, "utf-8");
//     console.log(`the file content => "${data}"`);
//   } catch (err) {
//     console.error("Error reading file:", err.message);
//   }
// };
// readFileSyncLog("./notes.txt");

// /15. Write asynchronously to a file.

// const writeFileAsync = (filePath, content) => {
//   fs.writeFile(filePath, content, "utf8", (err) => {
//     if (err) {
//       console.error("Error writing file:", err.message);
//     } else {
//       console.log("File saved successfully.");
//     }
//   });
// };
// writeFileAsync("./data.txt", "Async save");

// 16. Check if a directory exists

// const checkDirExists = (dirPath) => {
//   try {
//     fs.accessSync(dirPath);
//     console.log(true);
//   } catch (err) {
//     console.error(false);
//   }
// };
// checkDirExists("./folder");

// 17. Write a function that returns the OS platform and CPU architecture.

// const getOSInfo = () => {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };
// };
// console.log(getOSInfo());
