export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full py-2 md:py-4 border-b border-neutral-700/90 bg-gradient-to-r from-[#e65e9e] to-[#d4418e] shadow-lg backdrop-blur-sm">
      <div className="container mx-auto px-2 md:px-4">
        <div className="flex items-center justify-center">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-poppins font-semibold text-white drop-shadow-lg">
            <span className="relative">
              <span className="absolute inset-0 text-black opacity-25 transform translate-x-1 translate-y-1">
                Cady Training Academy
              </span>
              <span className="relative">
                Cady Training Academy
              </span>
            </span>
          </h1>
        </div>
      </div>
      <div className="container px-2 md:px-4 mx-auto relative text-xs md:text-sm">
        <div className="flex justify-center items-center">
          {/* Add your content here */}
        </div>
      </div>
    </nav>
  )
}

export default Navbar;
