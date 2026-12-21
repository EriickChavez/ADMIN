import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./features/auth";
import App from "./App";
import { WiringProvider, loadWiringConfig } from "./wiring";
import { API_URL } from "./api/client";

const queryClient = new QueryClient();

async function enableMocks() {
  if (import.meta.env.VITE_USE_MOCKS !== "true") return;
  try {
    const { worker } = await import("./mocks/browser");
    await worker.start({ onUnhandledFrame: "bypass" });
  } catch (error) {
    console.error(
      "[MSW] No arrancó. Corre `npx msw init public/ --save` y reinicia el servidor.",
      error,
    );
  }
}

void loadWiringConfig(`${API_URL}/wiring-config`);

enableMocks().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <WiringProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </WiringProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </StrictMode>,
  );
});
