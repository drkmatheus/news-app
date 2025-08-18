import { MainHeader } from "@/components/MainHeader/MainHeader";
import "../globals.css";

export const metadata = {
  title: "NetNews - Latest Updates",
  description: "Stay informed with the latest news and updates",
};

export default function ContentLayout({ children }) {
  return (
    <div>
      <MainHeader />
      <main>{children}</main>
    </div>
  );
}
