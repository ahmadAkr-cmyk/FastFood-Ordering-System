import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/shell/Navbar";
import { SideMenu } from "@/components/shell/SideMenu";
import { CartDrawer } from "@/components/shell/CartDrawer";
import { Footer } from "@/components/shell/Footer";
import { ChatWidget } from "@/components/ai/ChatWidget";
import { VoiceAgent } from "@/components/ai/VoiceAgent";
import { Toaster } from "sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-display font-bold">404</h1>
        <p className="mt-4 text-muted-foreground">This page slipped off the grill.</p>
        <a href="/" className="mt-6 inline-block btn-primary px-5 py-2 rounded-md text-sm font-medium">Back home</a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  
  const handleRetry = () => {
    try {
      reset();
      window.location.reload();
    } catch {
      window.location.reload();
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md text-center w-full">
        <h1 className="text-2xl text-display">Something burnt.</h1>
        <p className="mt-2 text-sm text-muted-foreground">We couldn't load this page.</p>
        <button
          onClick={handleRetry}
          className="mt-6 btn-primary px-5 py-2 rounded-md text-sm font-medium"
        >Try again</button>
      </div>
      <div className="mt-8 p-4 bg-red-900/20 border border-red-500/50 rounded-lg max-w-4xl w-full overflow-auto text-left">
        <p className="font-bold text-red-500 mb-2">DEBUG ERROR DETAILS:</p>
        <pre className="text-xs text-red-400 whitespace-pre-wrap">{error?.message}</pre>
        <pre className="text-[10px] text-red-300 whitespace-pre-wrap mt-2">{error?.stack}</pre>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Crucheeze — Premium Fast Food, Delivered Hot" },
      { name: "description", content: "Wood-fired pizzas, smash burgers, shawarmas, steaks and midnight deals — ordered in seconds." },
      { name: "theme-color", content: "#0A0A0A" },
      { property: "og:title", content: "Crucheeze — Premium Fast Food, Delivered Hot" },
      { property: "og:description", content: "Wood-fired pizzas, smash burgers, shawarmas, steaks and midnight deals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      // Preload hero frame 1 — browser fetches it at HTML parse time, before any JS
      { rel: "preload", href: "/hero-frames/frame_0002.webp", as: "image", fetchPriority: "high" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700&family=JetBrains+Mono:wght@500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1"><Outlet /></main>
        <Footer />
        <SideMenu />
        <CartDrawer />
        {/* AI chat disabled for now */}
        {/* <ChatWidget /> */}
        <VoiceAgent />
        <Toaster theme="dark" position="top-center" richColors />
      </div>
    </QueryClientProvider>
  );
}
