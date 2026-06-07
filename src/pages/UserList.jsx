import { Link, useLoaderData } from "react-router"
import { getUsers } from "../api/api"

const UserList = () => {
  const data = useLoaderData()
  
  return (
    <div>
      <h1 className="mb-2">Users</h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-2">
        {
          data.users.map((user) => (
            <div key={user.id} className="border p-4 rounded-md text-lg flex flex-col">            
              {/* Card Header */}
              <div className="border-b border-b-gray-200 pb-2">
                Name: {user.firstName} {user.lastName}
              </div>
              {/* Card Body */}
              <div className="border-b border-b-gray-200 pb-2 flex-1">
                <div className=" flex flex-col gap-0.5">
                  <span>Role: {user.role}</span>
                  <span>Phone Number: {user.phone}</span>
                  <span>Email: {user.email}</span>
                </div>
              </div>
              {/* Card Button */}
              <div className="ml-auto bg-blue-500 px-4 py-1 rounded-md mt-2 text-white">
                <Link to={user.id.toString()}>
                  View
                </Link>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

const loader = ({request: {signal}}) => {
  return getUsers({signal})
}

export const userListRoute = {
  loader,
  element: <UserList />
}