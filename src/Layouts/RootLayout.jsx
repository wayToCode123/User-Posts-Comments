import { NavLink, Outlet, ScrollRestoration, useNavigation } from "react-router"
import Loading from "../component.jsx/Loading"

const RootLayout = () => {
  const { state } = useNavigation()
  const isLoading = state === "loading"
  
  return (
    <div className="font-sans text-xl">
      <>
        {/* Navbar */}
        <nav className="sticky top-0 z-100 bg-indigo-950 flex justify-between items-center px-4 py-3">
          <div className="text-white">My App</div>
          <ul className="flex gap-4">
            <li>
              <NavLink to="posts" className={({isActive}) => isActive ? "text-red-600 underline underline-offset-4" : "text-white"}>Posts</NavLink>
            </li>
            <li>
              <NavLink to="users" className={({isActive}) => isActive ? "text-red-600 underline underline-offset-4" : "text-white"}>Users</NavLink>
            </li>
            <li>
              <NavLink to="todos" className={({isActive}) => isActive ? "text-red-600 underline underline-offset-4" : "text-white"}>Todos</NavLink>
            </li>
          </ul>
        </nav>
        <ScrollRestoration />
        {/* Loading Animation */}
        {
          isLoading && <Loading />
        }
        {/* Dynamic Page */}
        <div className="p-4 text-2xl">
          <Outlet />
        </div>
      </>
    </div>
  )
}

export default RootLayout