import * as multer from "multer";
import * as path from "path";

const storage = multer.diskStorage({
  destination: function (
    _req: any,
    file: any,
    cb: (arg0: null, arg1: string) => void
  ) {
    cb(null, "../../../../../../NodeJs/ECom/public/uploads/payment");
  },
  filename: function (
    req: any,
    file: { originalname: string },
    cb: (arg0: null, arg1: string) => void
  ) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const paymentupload = multer({ storage: storage });
