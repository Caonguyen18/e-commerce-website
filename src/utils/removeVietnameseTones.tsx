export const removeVietnameseTones = (str: string): string => {
  return str
    .normalize("NFD") // chuyển sang dạng có dấu tách riêng (e.g., "nữ" -> "nữ")
    .replace(/[\u0300-\u036f]/g, "") // xoá dấu
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
};