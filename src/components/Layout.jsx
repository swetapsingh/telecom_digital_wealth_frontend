import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B1220]">
      <Navbar />
      <main className="flex-1 p-6 bg-[#0B1220]">
        {children}
      </main>
    </div>
  );
}

export default Layout;
