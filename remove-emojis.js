import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Emoji regex pattern - matches most emoji characters
const emojiRegex =
  /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{231A}-\u{23FA}\u{24C2}\u{25AA}-\u{25FE}\u{FE0F}\u{200D}]+\s*/gu;

function removeEmojisFromFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const newContent = content.replace(emojiRegex, "");

    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, "utf8");
      console.log(`✓ Updated: ${path.basename(filePath)}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`✗ Error processing ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dirPath) {
  const items = fs.readdirSync(dirPath);
  let count = 0;

  items.forEach((item) => {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      count += processDirectory(fullPath);
    } else if (
      stat.isFile() &&
      (item.endsWith(".jsx") ||
        item.endsWith(".js") ||
        item.endsWith(".tsx") ||
        item.endsWith(".ts"))
    ) {
      if (removeEmojisFromFile(fullPath)) {
        count++;
      }
    }
  });

  return count;
}

// Start processing from src directory
const srcDir = path.join(__dirname, "src");
console.log("Removing emojis from all .jsx, .js, .tsx, .ts files...\n");

const filesUpdated = processDirectory(srcDir);

console.log(`\nDone! Updated ${filesUpdated} file(s).`);
