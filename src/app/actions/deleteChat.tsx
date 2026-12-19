"use server";

import { prisma } from "../libs/prismadb";
import { revalidatePath } from "next/cache";
import GetChatCreator from "./getChatCreator";

const genericError = { error: "The chat could not be deleted, please try again" };

const DeleteChat = async (slug: string) => {
  if (!slug) {
    console.error("Missing slug in DeleteChat.");
    return genericError;
  }

  const isCreator = await GetChatCreator(slug);

  if (!isCreator) {
    return { error: "The chat could not be deleted - not chat creator." };
  }

  try {
    await prisma.chat.delete({
      where: {
        slug,
      },
    });

    revalidatePath("/chat");

    return true;
  } catch (error: any) {
    console.log(`DeleteChat error for ${slug}:`, error);
    return genericError;
  }
};

export default DeleteChat;
