import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// spite, front row, noon
const line = "Buy SPF 100 sunscreen, vampire: your ex marries outdoors at noon, the dress code is linen, and spite deserves a front-row seat, not a fireball.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
