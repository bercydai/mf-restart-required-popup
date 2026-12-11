import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POPUP_MAX_CHARS = 199;
// Selected sharpest candidate: exact popup header + 11:58 PM Excel Enter-key focus-steal double twist
const POPUP_MESSAGE =
  "Restart Required to Update: we waited until 11:58 PM with Q4_Final.xlsx unsaved to add an AI button to Notepad, stole focus mid-cell, and pre-selected [Restart Now]—thanks for hitting Enter.";

function ensurePopupValid(msg: string): void {
  if (msg.trim() !== msg || msg.trim().length === 0) {
    throw new Error("Popup text must be non-empty without outer whitespace");
  }
  const chars = [...msg].length;
  if (chars < 1 || chars > POPUP_MAX_CHARS) {
    throw new Error(`Popup length ${chars} exceeds limit ${POPUP_MAX_CHARS}`);
  }
  if (msg.includes("\n") || msg.includes("\r")) {
    throw new Error("Popup message must be a single line");
  }
}

function outputPopup(): void {
  ensurePopupValid(POPUP_MESSAGE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
  }
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, POPUP_MESSAGE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(outFile, 0o644);
  }
}

outputPopup();
