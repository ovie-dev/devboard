import jsonwebtoken from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export const authenticate = async (req: NextRequest) => {
    const token = req.headers.get('authorization')?.split(" ")[1];
    if (!token) {
        return NextResponse.json({ message: "Access denied" }, { status: 401 });
    }

    try {
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET as string);
        return decoded;
    } catch (error) {
        return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
};