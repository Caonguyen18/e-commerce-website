import React, { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { clearNotification } from "../features/notification/notificationSlice";

const Notification: React.FC = () => {
  const dispatch = useAppDispatch();
  const { message, type } = useAppSelector((state) => state.notification);

  useEffect(() => {
    if (message && type) {
      toast[type](message); // ví dụ: toast.success(message)
      dispatch(clearNotification()); // clear sau khi hiển thị
    }
  }, [message, type, dispatch]);

  return (
    <ToastContainer
      position="top-right"
      autoClose={2000}
      hideProgressBar={false}
      newestOnTop={true}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
  );
};

export default Notification;
