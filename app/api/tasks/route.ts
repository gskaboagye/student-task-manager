import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET() {
  const client = await clientPromise;

  const tasks = await client
    .db("StudentTaskManager")
    .collection("tasks")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  return Response.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();

  const client = await clientPromise;

  const result = await client
    .db("StudentTaskManager")
    .collection("tasks")
    .insertOne({
      title: body.title,
      description: body.description,
      status: "Pending",
      createdAt: new Date(),
    });

  return Response.json(result);
}

export async function PUT(request: Request) {
  const body = await request.json();

  const client = await clientPromise;

  await client
    .db("StudentTaskManager")
    .collection("tasks")
    .updateOne(
      {
        _id: new ObjectId(body.id),
      },
      {
        $set: {
          status: body.status,
        },
      }
    );

  return Response.json({
    message: "Task Updated",
  });
}

export async function DELETE(request: Request) {
  const body = await request.json();

  const client = await clientPromise;

  await client
    .db("StudentTaskManager")
    .collection("tasks")
    .deleteOne({
      _id: new ObjectId(body.id),
    });

  return Response.json({
    message: "Task Deleted",
  });
}