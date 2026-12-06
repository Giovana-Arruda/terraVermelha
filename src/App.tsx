import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routers } from "./router";

const App = () => {
  const router = createBrowserRouter(routers);
  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RouterProvider router={router} />
    </TooltipProvider>
  );
};

<button
  onClick={() => {
    document.documentElement.classList.toggle("dark");
  }}
>
  Alternar tema
</button>

export default App;

