import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log(body);

    return NextResponse.json({
      success: true,
      message: "Inquiry submitted successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process inquiry.",
      },
      {
        status: 500,
      }
    );
  }
}
