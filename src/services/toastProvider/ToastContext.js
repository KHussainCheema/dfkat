import React, { createContext, useContext, useState } from "react";
import ToastMessage from "./ToastMessage";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({ message: "", visible: false });

  const showToast = (message) => {
    setToast({ message, visible: true });

    setTimeout(() => {
      setToast({ message: "", visible: false });
    }, 3 * 1000); // Hide after 3 seconds
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast.visible && <ToastMessage message={toast.message} />}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
