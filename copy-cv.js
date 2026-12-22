import { copyFile } from "node:fs";
import { join } from "node:path";

const cwd = process.cwd();
const cv_file = join(cwd, "cv", "main.pdf");
const public_path = join(cwd, "public", "cv.pdf");

(() => {
	try {
		copyFile(cv_file, public_path, () => {
			console.log("CV copied successfully");
		});
	} catch (error) {
		console.error("Error copying CV:", error);
		process.exitCode = 1;
	}
})();
