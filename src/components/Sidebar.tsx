import { navItems } from "#/constants"
import { Link } from "@tanstack/react-router"
import { useLocation } from "@tanstack/react-router"
import { cn } from "cn"

const Sidebar = () => {
  const pathname = useLocation().pathname
  console.log("This is the pathname: ", pathname)
  return (
    <>
      <aside className="sidebar">
        <Link to="/">
          <h1>StoreShovel</h1>
        </Link>
        <nav className="sidebar-nav">
          <ul className="flex flex-1 flex-col gap-6">
            {
              navItems.map(({ name, icon, url }) => (
                <Link key={name} to={url}>
                  <li className={cn("sidebar-nav-item", pathname === url && "shad-active")}>
                    <img className={cn("nav-icon", pathname === url && "nav-icon-active")} src={icon} alt={name} width={24} height={24} />
                    <p className="hidden lg:block">{name}</p>
                  </li>
                </Link>
              ))
            }
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar