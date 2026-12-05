import { useNavigate } from "react-router-dom";

export function scrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function useActions() {
  const navigate = useNavigate();
  return {
    book: () => { if (!scrollToId("appointment")) navigate("/doctors", { state: { scroll: "appointment" } }); },
    contact: () => scrollToId("contact"),
    go: (path: string, scroll?: string) => navigate(path, { state: scroll ? { scroll } : undefined }),
  };
}
