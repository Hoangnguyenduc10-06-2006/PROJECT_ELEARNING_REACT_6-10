import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import CloseIcon from "@mui/icons-material/Close";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 700,
  height: 330,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  p: 4,
};

export default function ModalUpdateSubject() {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Modal
        open={true}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-add-subject" variant="h6" component="h2">
            <div className="flex justify-between">
              <div className="font-semibold text-[20px] leading-[24px]">
                Cập nhật môn học
              </div>
              <CloseIcon></CloseIcon>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <TextField
              sx={{ width: "100%" }}
              id="outlined-basic"
              label="Tên môn học"
              variant="filled"
            />
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">
                Trạng thái
              </FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
              >
                <FormControlLabel
                  value="Đang hoạt dộng"
                  control={<Radio />}
                  label="Đang hoạt dộng"
                />
                <FormControlLabel
                  value="Ngừng hoạt động"
                  control={<Radio />}
                  label="Ngừng hoạt động"
                />
              </RadioGroup>
            </FormControl>
          </Typography>
          <div className="flex justify-end gap-1 ">
            <Button
              variant="text"
              sx={{
                background: "#E4E4E7",
                borderRadius: "10px",
                color: "black",
                width: "70px",
                height: "45px",
              }}
            >
              Hủy
            </Button>
            <Button
              variant="contained"
              sx={{
                background: "#007AFF",
                borderRadius: "10px",
                width: "70px",
                height: "45px",
              }}
            >
              Lưu
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
