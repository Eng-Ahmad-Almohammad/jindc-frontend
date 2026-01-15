import { LayoutCustomProps } from "@workspace/types";

export default function Layout({ children }: Readonly<LayoutCustomProps>) {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-white dark:bg-black-1 z-50 overflow-auto">
      {children}
    </div>
  );
}
