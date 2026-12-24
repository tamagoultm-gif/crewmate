import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SelectionProvider } from "@/components/selection/SelectionProvider";
import { SelectionBar } from "@/components/selection/SelectionBar";
import { auth } from "@/lib/auth";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  const account =
    !session?.user
      ? null
      : role === "ADMIN" || role === "EDITOR"
        ? { href: "/admin", label: "Admin" }
        : { href: "/dashboard", label: "My studio" };

  return (
    <SelectionProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar account={account} />
        <main className="flex-1">{children}</main>
        <Footer />
        <SelectionBar />
      </div>
    </SelectionProvider>
  );
}
