import { Button, Checkbox } from "@mui/material";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
export default function Register() {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="space-y-[20px] md:flex flex-col items-center ">
        <div className="space-y-[20px] md:flex flex-col items-center ">
          <p className="font-semibold text-4xl leading-[44px] text-gray-900">
            Đăng Ký tài khoản
          </p>
          <p className="font-normal text-xl leading-[30px] mb-[20px] text-gray-500">
            Đăng ký tài khoản để sử dụng dịch vụ
          </p>
        </div>

        <div className=" flex flex-col gap-5 ">
          <div className="flex gap-5  flex-1 ">
            <div className="flex flex-col gap-2 flex-1 ">
              <label className="font-semibold text-sm leading-5 text-gray-700">
                Họ và tên đệm
              </label>
              <TextField id="register-input-firstName" type="input" />
            </div>
            <div className="flex gap-5">
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-sm leading-5 text-gray-700">
                  Tên
                </label>
                <TextField id="register-input-name" type="input" />
              </div>
            </div>
          </div>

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

          <div>
            <FormControlLabel
              control={<Checkbox />}
              label={
                <span>
                  <span className="text-[#344054] text-base leading-6">
                    Bạn đông ý với {""}{" "}
                  </span>
                  <a className="text-[#007AFF] text-base leading-6">
                    chính sách và điều khoản
                  </a>
                </span>
              }
            />
          </div>
          <Button
            className="w-[480px] h-12 text-white rounded-lg font-semibold hover:bg-blue-700"
            variant="contained"
          >
            <div className="font-semibold text-base leading-7">Đăng ký</div>
          </Button>

          <div className="flex items-center justify-center ">
            Bạn đã có tài khoản? <a className="text-blue-500 font-semibold"> Đăng nhập</a>
          </div>
        </div>
      </div>
    </div>
  );
}
