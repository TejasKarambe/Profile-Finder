export const required = (value: any) =>
  value !== null &&
  value !== undefined &&
  value.toString().trim() !== "";
