"use server";
import * as z from "zod";
import { updateTag } from "next/cache";
import { Comment } from "../schema/commentSchema";

const postComment = async (previousState, formData) => {
  try {
    const commentData = Comment.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      content: formData.get("content"),
    });

    const eventId = Number(formData.get("eventId"));

    const payload = {
      eventId,
      name: commentData.name,
      content: commentData.content,
      date: new Date().toISOString(),
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/comments`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      if (response.status === 409) {
        return {
          success: false,
          message: "Unable to add the comment.",
        };
      }

      const body = await response.text();
      console.log("Comment failed:", response.status, body);

      return {
        success: false,
        message: "We couldn't add your comment. Please try again.",
      };
    }
    updateTag(`comments-${eventId}`);

    return {
      success: true,
      message: "Your comment has been added.",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "",
        fieldErrors: z.flattenError(error).fieldErrors,
      };
    }

    console.log(error.message);

    return {
      success: false,
      message: "We couldn't add your comment. Please try again.",
    };
  }
};
export default postComment;
