import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";

// Shared provider/chrome order for the app and isolated public rendering proof.
export function AppFrame({ children, Router = BrowserRouter, routerProps = {}, initialTheme }) {
  return <div className="App"><ThemeProvider initialTheme={initialTheme}>
    <Router {...routerProps}><AuthProvider>{children}
      <Toaster position="top-center" richColors />
    </AuthProvider></Router>
  </ThemeProvider></div>;
}
