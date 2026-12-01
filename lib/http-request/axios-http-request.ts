import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const httpRequest = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER,
  withCredentials: true,
});

// interface RetryConfig extends InternalAxiosRequestConfig {
//   _retry?: boolean;
// }

// let isRefreshing = false;
// let waitingRequests: Array<{
//   resolve: () => void;
//   reject: (error: unknown) => void;
// }> = [];

// const processWaitingRequests = (error?: unknown) => {
//   waitingRequests.forEach(({ resolve, reject }) => {
//     if (error) reject(error);
//     else resolve();
//   });
//   waitingRequests = [];
// };

// const AUTH_ROUTES = ["/auth/login", "/auth/signup", "/auth/logout", "/auth/refresh-token"];

// httpRequest.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const request = error.config as RetryConfig | undefined;

//     if (
//       error.response?.status !== 401 ||
//       !request ||
//       request._retry ||
//       AUTH_ROUTES.some((route) => request.url?.includes(route))
//     ) {
//       return Promise.reject(error);
//     }

//     request._retry = true;

//     if (isRefreshing) {
//       return new Promise<void>((resolve, reject) => waitingRequests.push({ resolve, reject }))
//         .then(() => httpRequest(request));
//     }

//     isRefreshing = true;
//     try {
//       await httpRequest.post("/auth/refresh-token");
//       processWaitingRequests();
//       return httpRequest(request);
//     } catch (refreshError) {
//       processWaitingRequests(refreshError);
//       if (typeof window !== "undefined" && window.location.pathname.startsWith("/app")) {
//         window.location.href = "/auth/login";
//       }
//       return Promise.reject(refreshError);
//     } finally {
//       isRefreshing = false;
//     }
//   },
// );

export default httpRequest;
