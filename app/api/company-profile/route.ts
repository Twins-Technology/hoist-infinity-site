import { NextResponse } from "next/server"

export const runtime = "nodejs"

function escapePdfText(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
}

function buildContentStream() {
  const rows = [
    { text: "HOIST INFINITY", size: 24, gap: 30 },
    { text: "Company Profile", size: 15, gap: 32 },
    { text: "Integrated elevators, escalators, and low-current systems for Saudi Arabia.", size: 12, gap: 18 },
    { text: "Core Services", size: 14, gap: 22 },
    { text: "- Elevator supply and installation", size: 12, gap: 18 },
    { text: "- Escalator supply and installation", size: 12, gap: 18 },
    { text: "- Maintenance, modernization, and spare parts support", size: 12, gap: 18 },
    { text: "- Access control, CCTV, and smart building systems", size: 12, gap: 24 },
    { text: "Coverage", size: 14, gap: 22 },
    { text: "Riyadh, Jeddah, Dammam, Qassim, and projects across Saudi Arabia.", size: 12, gap: 24 },
    { text: "Contact", size: 14, gap: 22 },
    { text: "Phone: +966 11 000 0000", size: 12, gap: 18 },
    { text: "Email: info@hoist-t.com", size: 12, gap: 18 },
    { text: "Web: hoist-t.com", size: 12, gap: 18 },
  ]

  const commands = ["BT", "72 760 Td"]

  rows.forEach((row, index) => {
    if (index > 0) {
      commands.push(`0 -${row.gap} Td`)
    }
    commands.push(`/F1 ${row.size} Tf`)
    commands.push(`(${escapePdfText(row.text)}) Tj`)
  })

  commands.push("ET")

  return commands.join("\n")
}

function buildPdfDocument() {
  const contentStream = buildContentStream()
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj",
    "2 0 obj\n<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>\nendobj",
    `4 0 obj\n<< /Length ${Buffer.byteLength(contentStream, "utf8")} >>\nstream\n${contentStream}\nendstream\nendobj`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj",
  ]

  let pdf = "%PDF-1.4\n"
  const offsets = [0]

  for (const object of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"))
    pdf += `${object}\n`
  }

  const startXref = Buffer.byteLength(pdf, "utf8")
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += "0000000000 65535 f \n"

  for (let index = 1; index < offsets.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`
  pdf += `startxref\n${startXref}\n%%EOF`

  return Buffer.from(pdf, "utf8")
}

export async function GET() {
  const pdf = buildPdfDocument()

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="hoist-infinity-company-profile.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  })
}
