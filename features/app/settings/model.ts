export type DisplayNameState =
  | { status: "idle"; value?: undefined; message?: undefined }
  | { status: "saved"; value: string; message?: undefined }
  | { status: "invalid" | "error"; value: string; message: string }
  | { status: "signed-out"; value: string; message?: undefined };
