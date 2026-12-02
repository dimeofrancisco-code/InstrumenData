import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { ensureInstrumentsTable, getDb } from "@/lib/db";

export async function GET() {
  try {
    await ensureInstrumentsTable();
    const sql = getDb();
    const instruments = await sql`
      SELECT id, person_name, instrument_name, part_number, serial_number, photo_url, created_at
      FROM instruments
      ORDER BY created_at DESC
    `;
    return NextResponse.json(instruments);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "No se pudo cargar el listado." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const personName = String(form.get("personName") ?? "").trim();
    const instrumentName = String(form.get("instrumentName") ?? "").trim();
    const partNumber = String(form.get("partNumber") ?? "").trim();
    const serialNumber = String(form.get("serialNumber") ?? "").trim();
    const photo = form.get("photo");

    if (!personName || !instrumentName || !partNumber || !serialNumber) {
      return NextResponse.json(
        { error: "Completá todos los datos obligatorios." },
        { status: 400 },
      );
    }

    if (!(photo instanceof File) || photo.size === 0) {
      return NextResponse.json(
        { error: "Seleccioná una foto." },
        { status: 400 },
      );
    }

    if (!photo.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "El archivo debe ser una imagen." },
        { status: 400 },
      );
    }

    if (photo.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "La foto no puede superar 5 MB." },
        { status: 400 },
      );
    }

    const extension = photo.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "jpg";
    const blob = await put(`instruments/${crypto.randomUUID()}.${extension}`, photo, {
      access: "public",
      addRandomSuffix: false,
    });

    await ensureInstrumentsTable();
    const sql = getDb();
    const rows = await sql`
      INSERT INTO instruments
        (person_name, instrument_name, part_number, serial_number, photo_url)
      VALUES (${personName}, ${instrumentName}, ${partNumber}, ${serialNumber}, ${blob.url})
      RETURNING id, person_name, instrument_name, part_number, serial_number, photo_url, created_at
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "No se pudo cargar el instrumento." },
      { status: 500 },
    );
  }
}
