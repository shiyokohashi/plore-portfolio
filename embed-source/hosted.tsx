import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { useStore } from "@/lib/store"

// Portfolio embed: start in a mid-season sample crew, or from onboarding with #new.
async function boot() {
  if (!useStore.getState().hydrated)
    await new Promise<void>((ok) => {
      const un = useStore.subscribe((s) => { if (s.hydrated) { un(); ok() } })
      setTimeout(() => { useStore.setState({ hydrated: true }); ok() }, 2500)
    })
  const hash = location.hash
  if (hash === "#new" || hash === "#demo") useStore.getState().reset()
  if (hash !== "#new" && !useStore.getState().crew) useStore.getState().joinCrew("Alex", "SUNSET")
  createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>)
}
void boot()
