"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { store } from "./index";
import { setUser, clearUser, setAuthLoading } from "./auth-slice";
import httpRequest from "@/lib/http-request/axios-http-request";
import type { UserInterface } from "@/types/auth.types";
import RoleBasedRedirect from "./role-based-redirect";

/**
 * Restores the session on page load and rotates cookies while the user is active.
 * The browser never reads either token; the API manages them as HTTP-only cookies.
 */
// function AuthInitializer({ children }: { children: React.ReactNode }) {
//   const lastActivity = useRef(Date.now());

//   useEffect(() => {
//     let mounted = true;

//     const restoreSession = async () => {
//       try {
//         // Rotate both tokens on a new visit when the refresh cookie is still valid.
//         let response;
//         try {
//           await httpRequest.post("/auth/refresh-token");
//           response = await httpRequest.get<UserInterface>("/auth/session");
//         } catch {
//           // Keep a still-valid access-token session if refresh has expired.
//           response = await httpRequest.get<UserInterface>("/auth/session");
//         }

//         if (mounted) store.dispatch(setUser(response.data));
//       } catch {
//         if (mounted) store.dispatch(clearUser());
//       }
//     };

//     void restoreSession();

//     const markActive = () => {
//       lastActivity.current = Date.now();
//     };

//     const activityEvents = [
//       "mousemove",
//       "keydown",
//       "click",
//       "scroll",
//       "touchstart",
//     ];
//     activityEvents.forEach((event) =>
//       window.addEventListener(event, markActive, { passive: true }),
//     );

//     // Rotate both tokens every 10 minutes only if the user has recently been active.
//     const interval = window.setInterval(
//       async () => {
//         const isActive = Date.now() - lastActivity.current < 10 * 60 * 1000;
//         if (isActive && document.visibilityState === "visible") {
//           try {
//             await httpRequest.post("/auth/refresh-token");
//           } catch {
//             store.dispatch(clearUser());
//           }
//         }
//       },
//       10 * 60 * 1000,
//     );

//     return () => {
//       mounted = false;
//       window.clearInterval(interval);
//       activityEvents.forEach((event) =>
//         window.removeEventListener(event, markActive),
//       );
//     };
//   }, []);

//   return <>{children}</>;
// }

function AuthInitializer({ children }: { children: React.ReactNode }) {
  const lastActivity = useRef(Date.now());

  useEffect(() => {
    let mounted = true;

    const restoreSession = async () => {
      try {
        // Step 1: Try refreshing both tokens.
        try {
          await httpRequest.post("/auth/refresh-token");
        } catch {
          // Continue using the existing access token if valid.
        }

        // Step 2: Fetch the latest user from MongoDB.
        const response = await httpRequest.get<{
          success: boolean;
          user: UserInterface;
        }>("/auth/session");

        // Step 3: Store user in Redux.
        if (mounted && response.data.success) {
          store.dispatch(setUser(response.data.user));
        }
      } catch {
        if (mounted) store.dispatch(clearUser());
      } finally {
        if (mounted) {
          store.dispatch(setAuthLoading(false));
        }
      }
    };

    void restoreSession();

    const markActive = () => {
      lastActivity.current = Date.now();
    };

    const activityEvents = [
      "mousemove",
      "keydown",
      "click",
      "scroll",
      "touchstart",
    ];

    activityEvents.forEach((event) =>
      window.addEventListener(event, markActive, { passive: true }),
    );

    const interval = window.setInterval(
      async () => {
        const isActive = Date.now() - lastActivity.current < 10 * 60 * 1000;

        if (isActive && document.visibilityState === "visible") {
          try {
            await httpRequest.post("/auth/refresh-token");
          } catch {
            store.dispatch(clearUser());
          }
        }
      },
      10 * 60 * 1000,
    );

    return () => {
      mounted = false;
      window.clearInterval(interval);

      activityEvents.forEach((event) =>
        window.removeEventListener(event, markActive),
      );
    };
  }, []);

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthInitializer>
        <RoleBasedRedirect />
        {children}
      </AuthInitializer>
    </Provider>
  );
}
