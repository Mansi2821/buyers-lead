// import { NextResponse } from "next/server";
// import {prisma} from "@/lib/prisma";
// import { buyerSchema, BuyerInput } from "@/lib/validation";
// import { z } from "zod";

// // Typed JSON response helper
// function jsonResponse<T>(data: T, status = 200) {
//   return NextResponse.json(data, { status });
// }

// // ---- POST /api/buyers ----
// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const parsed: BuyerInput = buyerSchema.parse(body);

//     const buyer = await prisma.buyer.create({
//       data: {
//         fullName: parsed.fullName,
//         email: parsed.email ?? null,
//         phone: parsed.phone,
//         city: parsed.city,
//         propertyType: parsed.propertyType,
//         bhk: parsed.bhk || null, // ensure null not undefined
//         purpose: parsed.purpose,
//         budgetMin: parsed.budgetMin ?? null,
//         budgetMax: parsed.budgetMax ?? null,
//         timeline:
//           parsed.timeline === "0-3m"
//             ? "M0_3"
//             : parsed.timeline === "3-6m"
//             ? "M3_6"
//             : parsed.timeline === ">6m"
//             ? "GT6m"
//             : "Exploring",
//         source: parsed.source,
//         notes: parsed.notes ?? null,
//         tags: parsed.tags ?? [],
//         status: parsed.status ?? "New",
//         ownerId: "demo-user",
//       },
//     });

//     return jsonResponse(buyer, 201);
//   } catch (err) {
//     if (err instanceof z.ZodError) {
//       return jsonResponse({ errors: err.errors }, 400);
//     }

//     console.error("Error creating buyer:", err);
//     return jsonResponse(
//       { error: "Something went wrong while creating the buyer." },
//       500
//     );
//   }
// }

// // ---- GET /api/buyers ----
// export async function GET() {
//   try {
//     const buyers = await prisma.buyer.findMany({
//       orderBy: { updatedAt: "desc" },
//     });
//     return jsonResponse(buyers, 200);
//   } catch (err) {
//     console.error("Error fetching buyers:", err);
//     return jsonResponse({ error: "Failed to fetch buyers." }, 500);
//   }
// }











// import { NextResponse } from "next/server";
// import {prisma} from "@/lib/prisma"; // fixed import (no destructuring)
// import { buyerSchema, BuyerInput } from "@/lib/validation";
// import { z } from "zod";

// // Typed JSON response helper
// function jsonResponse<T>(data: T, status = 200) {
//   return NextResponse.json(data, { status });
// }

// // ---- POST /api/buyers ----
// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const parsed: BuyerInput = buyerSchema.parse(body);

//     // Normalize numeric values (convert strings -> numbers)
//     const bhk =
//       parsed.bhk !== undefined && parsed.bhk !== null
//         ? Number(parsed.bhk)
//         : null;
//     const budgetMin =
//       parsed.budgetMin !== undefined && parsed.budgetMin !== null
//         ? Number(parsed.budgetMin)
//         : null;
//     const budgetMax =
//       parsed.budgetMax !== undefined && parsed.budgetMax !== null
//         ? Number(parsed.budgetMax)
//         : null;

//     // Normalize timeline values
//     const timeline =
//       parsed.timeline === "0-3m"
//         ? "M0_3"
//         : parsed.timeline === "3-6m"
//         ? "M3_6"
//         : parsed.timeline === ">6m"
//         ? "GT6m"
//         : "Exploring";

//     const buyer = await prisma.buyer.create({
//       data: {
//         fullName: parsed.fullName,
//         email: parsed.email ?? null,
//         phone: parsed.phone,
//         city: parsed.city,
//         propertyType: parsed.propertyType,
//         bhk, // normalized number or null
//         purpose: parsed.purpose,
//         budgetMin,
//         budgetMax,
//         timeline,
//         source: parsed.source,
//         notes: parsed.notes ?? null,
//         tags: parsed.tags ?? [],
//         status: parsed.status ?? "New",
//         ownerId: "demo-user",
//       },
//     });

//     return jsonResponse(buyer, 201);
//   } catch (err) {
//     if (err instanceof z.ZodError) {
//       return jsonResponse({ errors: err.errors }, 400);
//     }

//     console.error("Error creating buyer:", err);
//     return jsonResponse(
//       { error: "Something went wrong while creating the buyer." },
//       500
//     );
//   }
// }

// // ---- GET /api/buyers ----
// export async function GET() {
//   try {
//     const buyers = await prisma.buyer.findMany({
//       orderBy: { updatedAt: "desc" },
//     });
//     return jsonResponse(buyers, 200);
//   } catch (err) {
//     console.error("Error fetching buyers:", err);
//     return jsonResponse({ error: "Failed to fetch buyers." }, 500);
//   }
// }








import { NextResponse } from "next/server";
import {prisma} from "@/lib/prisma"; // ✅ default export, no destructure
import { buyerSchema, BuyerInput } from "@/lib/validation";
import { z } from "zod";

// Typed JSON response helper
function jsonResponse<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

// ---- POST /api/buyers ----
export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("📩 Incoming body:", body);

    const parsed: BuyerInput = buyerSchema.parse(body);
    console.log("✅ Parsed body:", parsed);

    const buyer = await prisma.buyer.create({
      data: {
        fullName: parsed.fullName,
        email: parsed.email ?? null,
        phone: parsed.phone,
        city: parsed.city,
        propertyType: parsed.propertyType,
        bhk: parsed.bhk || null, // ensure null not undefined
        purpose: parsed.purpose,
        budgetMin: parsed.budgetMin ?? null,
        budgetMax: parsed.budgetMax ?? null,
        timeline:
          parsed.timeline === "0-3m"
            ? "M0_3"
            : parsed.timeline === "3-6m"
            ? "M3_6"
            : parsed.timeline === ">6m"
            ? "GT6m"
            : "Exploring",
        source: parsed.source,
        notes: parsed.notes ?? null,
        tags: parsed.tags ?? [],
        status: parsed.status ?? "New",
        ownerId: "demo-user",
      },
    });

    return jsonResponse(buyer, 201);
  } catch (err) {
    if (err instanceof z.ZodError) {
      console.error("❌ Zod validation error:", err.errors);
      return jsonResponse({ errors: err.errors }, 400);
    }

    console.error("❌ Unexpected error:", err);
    return jsonResponse(
      { error: "Something went wrong while creating the buyer." },
      500
    );
  }
}

// ---- GET /api/buyers ----
export async function GET() {
  try {
    const buyers = await prisma.buyer.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return jsonResponse(buyers, 200);
  } catch (err) {
    console.error("Error fetching buyers:", err);
    return jsonResponse({ error: "Failed to fetch buyers." }, 500);
  }
}

