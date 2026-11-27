"use server";

import { prisma } from "../libs/prismadb";
import getCurrentUser from "./getCurrentUser";

const IsTitleUsed = async (title: string) => {
  const currentUser = await getCurrentUser();

  try {
    const isTitleUsed = await prisma.chat.findFirst({
      where: {
        title,
        userId: currentUser?.id,
      },
    });

    if (isTitleUsed) {
      return true;
    }

    return false;
  } catch (error: any) {
    return error;
  }
};

export default IsTitleUsed;
