import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { AuthorsType } from "@/db/schema";
import {
  and,
  desc,
  eq,
  gte,
  lte,
  lt,
  type SQL,
} from "drizzle-orm";
import bcrypt from "bcrypt";
import { getAuthTokenForAuthor } from "@/lib/utilities/token";
import { authenticate } from "@/app/middlwares/protctedRoutes";



export const POST = async (request: NextRequest) => {
    try {
        const { email, password } = await request.json();

        if (!email) {
            return NextResponse.json({ error: "Email is required." }, { status: 400 });
        }
        if (!password) {
            return NextResponse.json({ error: "Password is required." }, { status: 400 });
        }

        const existingAuthor = await db.select().from(AuthorsType).where(eq(AuthorsType.email, email)).limit(1);

        if (existingAuthor.length === 0) {
            return NextResponse.json({ error: "Author with this email does not exists." }, { status: 400 });
        }

        const compare = await bcrypt.compare(password, existingAuthor[0].passwordHash);

        // const compare = await bcrypt.compare(existingAuthor[0].passwordHash, password);

        if (!compare) {
            return NextResponse.json({ error: "Invalid password." }, { status: 400 });
        }


         const token = getAuthTokenForAuthor({ userId: existingAuthor[0].passwordHash, email });

        if (!token) {
            return NextResponse.json({ error: "Failed to generate auth token." }, { status: 500 });
        }

        return NextResponse.json({ message: "Author logged in successfully.", token }, { status: 200 });
       

    } catch (error) {
        console.error("Error creating author:", error);
        return NextResponse.json({ error: "Internal server error." }, { status: 500 });
    }
}

export const GET = async (request: NextRequest) => {
    try {
        const authResult = await authenticate(request);
        if (authResult instanceof NextResponse) {
            return authResult;
        }

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: "Author ID is required." }, { status: 400 });
        }

        const authors = await db.select().from(AuthorsType).where(eq(AuthorsType.id, id));
       
        if (authors.length === 0) {
            return NextResponse.json({ error: "No authors found." }, { status: 404 });
        }
        
        return NextResponse.json(authors, { status: 200 });
    } catch (error) {
        console.error("Error fetching authors:", error);
        return NextResponse.json({ error: "Internal server error." }, { status: 500 });
    }
}