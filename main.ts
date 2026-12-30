import { fileURLToPath } from "node:url";

/** Equivalent of Python's `if __name__ == "__main__"`. */
export const isMain = (moduleUrl: string) => process.argv[1] === fileURLToPath(moduleUrl);
