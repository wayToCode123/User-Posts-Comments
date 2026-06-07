import { Link } from "react-router"

const PostCard = ({ title, body, id }) => {
  return (
    <div
      className="border p-4 rounded-md text-lg flex flex-col"
    >
      {/* Card Title */}
      <div className="border-b border-b-gray-200 pb-2">
        Title: {title}
      </div>
      {/* Card Body */}
      <div className="border-b border-b-gray-200 pb-2 flex-1">
          Body: {body}
      </div>
      {/* Card Button */}
      <div className="ml-auto bg-blue-500 px-4 py-1 rounded-md mt-2 text-white">
        <Link to={`/posts/${id}`}>View</Link>
      </div>
    </div>
  )
}

export default PostCard