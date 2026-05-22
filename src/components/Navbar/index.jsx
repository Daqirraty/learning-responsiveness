
const Navbar = () => {
  return (
    <div className="flex flex-col gap-y-[1rem] md:gap-y-0 md:flex-row  p-5 justify-around items-center">
        <p><a href="/">craft.</a></p>
        <ul className="flex items-center gap-5">
            <li><a href="/why">Why</a></li>
            <li><a href="/get-started">Get started</a></li>
            <li><a href="/docs">Docs</a></li>
        </ul>
    </div>
  )
}

export default Navbar