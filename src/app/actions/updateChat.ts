"use server";

import { prisma } from "../libs/prismadb";
import { IUpdateChat } from "../types";
import GetChatCreator from "./getChatCreator";

const genericError = { error: "The chat could not be updated, please try again" };

const UpdateChat = async ({ fields }: IUpdateChat) => {
  let { slug, published, title, cache } = fields;

  if (!slug) {
    console.error("Missing slug in UpdateChat.");
    return genericError;
  }

  const isCreator = await GetChatCreator(slug);

  if (!isCreator) {
    return { error: "The chat could not be updated - not chat creator." };
  }

  if (!published && !title && !cache) {
    console.error(`No fields specified in UpdateChat for slug: ${slug}`);
    return genericError;
  }

  try {
    const updatedChat = await prisma.chat.update({
      where: {
        slug,
      },
      data: {
        ...(published && { published: published }),
        ...(title && { title: title }),
        ...(cache && { cache: cache }),
      },
    });

    return updatedChat;
  } catch (error: any) {
    console.log(`UpdateChat error for ${slug}:`, error);
    return genericError;
  }
};

export default UpdateChat;
