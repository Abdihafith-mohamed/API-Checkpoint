
const Navbar = () => {
  return (
    <header className="bg-purple-950">
      <nav className="flex container mx-auto justify-between items-center py-5">
        <a href="index.html" className="logo flex items-center">
         
          <h1 className="font-bold italic text-lg text-white">Global Trackers</h1>
        </a>
        <ul className="flex gap-5 text-red-500 font-bold">
          <li>
            <a href="login.html">Login</a>
          </li>
          <li>
            <a href="register.html">Register</a>
          </li>
          <li>
            <a href="dashboard.html">Dashboard</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar