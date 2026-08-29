import { NextResponse } from "next/server";
let tasks=[
    {id : 1,
         title: "Review Route Handlers",
        completed: false},
    {id : 2,
    title: "Implement API Endpoints",
    completed: false},
];

export async function GET() {
    return  NextResponse.json(tasks);}

export async function POST(request: Request) {
    const body = await request.json();
    const newTask = {
        id: tasks.length + 1,
        title: body.title,
        completed:body.completed,
    };
    tasks.push(newTask);
    return NextResponse.json(newTask, {status: 201});
}