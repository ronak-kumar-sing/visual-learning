import "./library.css";
import "./player.css";

export default function SystemDesignLayout({ children }: LayoutProps<"/system-design">) {
  return <div className="sd-dark dark min-h-screen">{children}</div>;
}
