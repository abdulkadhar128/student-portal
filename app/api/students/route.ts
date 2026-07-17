import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const students = await prisma.student.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(students);
    } catch (error) {
        console.error("GET STUDENTS ERROR:", error);

        return NextResponse.json(
            {
                error: "Failed to fetch students",
                details: String(error),
            },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const student = await prisma.student.create({
            data: {
                name: body.name,
                email: body.email,
                department: body.department,
                year: Number(body.year),
                cgpa: Number(body.cgpa),
            },
        });

        return NextResponse.json(student);
    } catch (error) {
        console.error("CREATE STUDENT ERROR:", error);

        return NextResponse.json(
            {
                error: "Failed to create student",
                details: String(error),
            },
            { status: 500 }
        );
    }
}