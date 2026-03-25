//Components
import Header from "@/components/Header";
import Main from "@/components/Main";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F3F4]">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
