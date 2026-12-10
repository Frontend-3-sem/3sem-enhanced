"use server";

import { revalidatePath } from "next/cache";

export default async function deleteComment(formData) {
  const id = formData.get("id");
  const eventId = formData.get("eventId");

  console.log("Deleting comment ID:", id);

  if (!id || !eventId) {
    throw new Error("Missing comment ID or event ID");
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/comments/${id}`,
    {
      method: "DELETE",
    },
  );

  if (!response.ok) {
    const body = await response.text();
    console.error("Delete failed:", body);
    throw new Error(`Failed to delete comment (${response.status})`);
  }

  revalidatePath("/event/[slug]", "page");
}
