import { post } from "../utils/requestserver";

export const postContact = async (data) => {
  try {
    const result = await post("contact", data);
    return result.data;
  } catch (error) {
    console.error("Lỗi khi gửi liên hệ:", error);
    throw error;
  }
};
