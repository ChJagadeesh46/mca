export default function Header() {
  return (
    <header className="bg-white/10 backdrop-blur-md shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-bold text-white tracking-wide">
          MyWebsite is 
        </h1>

        <nav className="space-x-8 text-white font-medium">
          <a href="#" className="hover:text-yellow-300 transition">Home</a>
          <a href="#" className="hover:text-yellow-300 transition">About</a>
          <a href="#" className="hover:text-yellow-300 transition">Contact</a>
          <a href="#" className="hover:text-yellow-300 transition">Service</a>
          <a href="#" className="hover:text-yellow-300 transition">Products</a>
        </nav>

      </div>
    </header>
  );
}