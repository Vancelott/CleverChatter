"use server";

import { prisma } from "../libs/prismadb";
import { IUpdateChat } from "../types";

const UpdateChat = async ({ fields }: IUpdateChat) => {
  let { slug, published, title, cache } = fields;

  if (!slug) {
    console.error("Missing slug in UpdateChat.");
    return;
  }

  if (!published && !title && !cache) {
    console.error(`No fields specified in UpdateChat for slug: ${slug}`);
    return;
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
    console.log("UpdateChat error:", error);
    return null;
  }
};

export default UpdateChat;
