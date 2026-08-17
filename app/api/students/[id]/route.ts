import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const student = await prisma.student.findUnique({
            where: { id },
        });

        if (!student) {
            return NextResponse.json({ error: "Student not found" }, { status: 404 });
        }

        return NextResponse.json(student);
    } catch (error) {
        console.error("GET STUDENT ERROR:", error);
        return NextResponse.json(
            { error: "Failed to fetch student", details: String(error) },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();

        const updatedStudent = await prisma.student.update({
            where: { id },
            data: {
                name: body.name,
                email: body.email,
                department: body.department,
                year: Number(body.year),
                cgpa: body.cgpa !== undefined && body.cgpa !== null && body.cgpa !== "" ? Number(body.cgpa) : null,
            },
        });

        return NextResponse.json(updatedStudent);
    } catch (error) {
        console.error("UPDATE STUDENT ERROR:", error);
        return NextResponse.json(
            {
                error: "Failed to update student",
                details: String(error),
            },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await prisma.student.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Student deleted successfully" });
    } catch (error) {
        console.error("DELETE STUDENT ERROR:", error);
        return NextResponse.json(
            {
                error: "Failed to delete student",
                details: String(error),
            },
            { status: 500 }
        );
    }
}
