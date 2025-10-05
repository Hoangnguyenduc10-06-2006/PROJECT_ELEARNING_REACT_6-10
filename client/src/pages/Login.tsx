import { Button, Checkbox } from "@mui/material";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="space-y-[20px] md:flex flex-col items-center ">
        <div className="space-y-[20px] md:flex flex-col text-left w-full mb-8">
          <p className="font-semibold text-[52px] leading-[62px] ">Đăng nhập</p>
          <p className="font-normal text-[18px] leading-[30px] text-gray-600">
            Đăng nhập tài khoản để sử dụng hệ thống quản lý
          </p>
        </div>

        <div className=" flex flex-col gap-5 ">
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-sm leading-5 text-gray-700">
              Email
            </label>
            <TextField
              placeholder="you@company.com"
              className="w-full"
              id="register-input-email"
              type="email"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold text-sm leading-5 text-gray-700">
              Mật khẩu
            </label>
            <TextField
              className="w-full"
              id="register-input-password"
              type="password"
              autoComplete="current-password"
            />
          </div>

          <div className="">
            <FormControlLabel
              control={<Checkbox />}
              label={
                <div className="flex justify-between w-[430px] items-center">
                  <span className="text-[#344054] text-base leading-6">
                    Nhớ tài khoản
                  </span>
                  <a
                    href=""
                    className="text-blue-600 text-base leading-6 font-semibold"
                  >
                    Quên mật khẩu?
                  </a>
                </div>
              }
            />
          </div>
          <Button
            className="w-[480px] h-12 text-white rounded-lg font-semibold hover:bg-blue-700"
            variant="contained"
          >
            <div className="font-semibold text-base leading-7">Đăng nhập</div>
          </Button>

          <div className="flex items-center justify-center ">
            Bạn chưa có tài khoản?{" "}
            <a className="text-blue-500 font-semibold"> Đăng ký</a>
          </div>
        </div>
      </div>
    </div>
  );
}
