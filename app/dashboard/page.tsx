import Sidebar from "@/components/sidebar";
import Header from "@/components/Header";


export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#f4f7fa]">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header />
        
      </main>
    </div>
  );
}
