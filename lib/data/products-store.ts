/**
 * File-based products store.
 * Reads from / writes to public/data/products.json at runtime.
 * Falls back to the bundled CMS seed data on first run.
 */

import fs from "fs"
import path from "path"
import { seedProducts } from "./data-seeds"
import {
  type MainCategory,
  withCategoryMedia,
} from "./products"

const DATA_FILE = path.join(process.cwd(), "public", "data", "products.json")

function ensureDataFile(): void {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(seedProducts, null, 2), "utf-8")
  }
}

export function readCategories(): MainCategory[] {
  ensureDataFile()
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      writeCategories(seedProducts)
      return withCategoryMedia(seedProducts)
    }

    return withCategoryMedia(JSON.parse(raw) as MainCategory[])
  } catch {
    writeCategories(seedProducts)
    return withCategoryMedia(seedProducts)
  }
}

export function writeCategories(categories: MainCategory[]): void {
  ensureDataFile()
  fs.writeFileSync(DATA_FILE, JSON.stringify(withCategoryMedia(categories), null, 2), "utf-8")
}
