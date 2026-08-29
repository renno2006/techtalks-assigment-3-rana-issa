import {NextResponse} from "next/server";
let tasks = [
    {id: 1, title: "Review Route Handlers", completed: false},
    {id: 2, title: "Implement API Endpoints", completed: false},
];
export async function GET() {
    return NextResponse.json(tasks);
}

export async function PATCH(request: Request,
     {params}: {params:Promise< {id: string}>}) {
    const {id} = await params;
    const body = await request.json();
    const task = tasks.find((task) => task.id ===Number(id));
    if (!task) {
        return NextResponse.json({error: "Task not found"}, {status: 404});
    }
    if (!Number.isInteger(body.completed)) {
        return NextResponse.json({error: "Invalid completed value"}, {status: 400});
    }
    task.title = body.title;
    Object.assign(task, body);
    return NextResponse.json(task);
}

export async function DELETE(request: Request,
     {params}: {params: Promise<{id: string}>}) {
    const {id} = await params;
    tasks = tasks.filter((task) => task.id !== Number(id));
    if (!tasks.find((task) => task.id === Number(id))) {
        return NextResponse.json({error: "Task not found"}, {status: 404});}
    return NextResponse.json({message: "Task deleted successfully"}, {status: 200});
     }
