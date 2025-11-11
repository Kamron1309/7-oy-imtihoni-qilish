// import { useMutation } from "react-query";
// import { useAxios } from "../useAxios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";

// interface LoginData {
//   email: string;
//   password: string;
// }

// export const useLoginMutation = () => {
//   const axios = useAxios();
//   const navigate = useNavigate();

//   return useMutation({
//     mutationKey: ["login"],
//     mutationFn: (data: LoginData) =>
//       axios({ url: "api/auth/sign-in", body: data, method: "POST" }),
//     onSuccess: (response: any) => {
//       // API response ni tekshirish: token qayerda keladi
//       const token = response?.token || response?.data?.token;

//       if (token) {
//         // Tokenni cookies ga yozish
//         Cookies.set("token", token, { expires: 7 }); // 7 kun saqlanadi
//         toast.success("Dashboardga xush kelibsiz!");
//         navigate("/"); // Dashboardga yo'naltirish
//       } else {
//         toast.error("Token topilmadi!");
//       }
//     },
//     onError: (error: any) => {
//       const message = error?.response?.data?.message || "Email yoki parol noto'g'ri!";
//       toast.error(message);
//       console.error(error);
//     },
//   });
// };


import { useMutation } from "@tanstack/react-query";
import { useAxios } from "../useAxios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

interface LoginData {
  email: string;
  password: string;
}

export const useLoginMutation = () => {
  const axios = useAxios();
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["login"],
    mutationFn: (data: LoginData) =>
      axios({ url: "api/auth/sign-in", body: data, method: "POST" }),
    onSuccess: (response: any) => {
      // API response ni tekshirish: token qayerda keladi
      const token = response?.token || response?.data?.token;

      if (token) {
        Cookies.set("token", token, { expires: 7 }); // 7 kun saqlanadi
        toast.success("Dashboardga xush kelibsiz!");
        navigate("/"); // Dashboardga yo'naltirish
      } else {
        toast.error("Token topilmadi!");
      }
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || "Email yoki parol noto'g'ri!";
      toast.error(message);
      console.error(error);
    },
  });
};
