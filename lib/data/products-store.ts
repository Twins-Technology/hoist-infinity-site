/**
 * File-based products store.
 * Reads from / writes to public/data/products.json at runtime.
 * Falls back to the static products.ts data on first run.
 */

import fs from "fs"
import path from "path"
import {
  mainCategories as staticCategories,
  type MainCategory,
  withCategoryMedia,
} from "./products"

const DATA_FILE = path.join(process.cwd(), "public", "data", "products.json")

function ensureDataFile(): void {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(staticCategories, null, 2), "utf-8")
  }
}

export function readCategories(): MainCategory[] {
  ensureDataFile()
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      writeCategories(staticCategories)
      return withCategoryMedia(staticCategories)
    }

    return withCategoryMedia(JSON.parse(raw) as MainCategory[])
  } catch {
    writeCategories(staticCategories)
    return withCategoryMedia(staticCategories)
  }
}

export function writeCategories(categories: MainCategory[]): void {
  ensureDataFile()
  fs.writeFileSync(DATA_FILE, JSON.stringify(withCategoryMedia(categories), null, 2), "utf-8")
}
