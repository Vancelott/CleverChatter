import { ActionError } from "../types";

export const isActionError = (error: any): error is ActionError => {
  return error && "error" in error && error.error;
};
