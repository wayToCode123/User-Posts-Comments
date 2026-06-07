import { useLoaderData } from "react-router";
import { getPosts, getTodos, getUser } from "../api/api";
import PostCard from "../component.jsx/postCard";
import TodoItem from "../component.jsx/todoItem";

const User = () => {
  const { user, todos, posts } = useLoaderData();

  return (
    <div className="text-[16px]">
      <h1 className="text-3xl">{user.firstName} {user.lastName}</h1>
      {/* User Details */}
      <div className="my-3">{user.email}</div>
      <div className="mb-4">
        <div>
          <b>Company:</b> {user.company.name}
        </div>
        <div>
          <b>Role:</b> {user.role}
        </div>
        <div>
          <b>Address:</b> {user.address.address} {user.address.city}{" "}
          {user.address.postalCode}
        </div>
      </div>
      {/* Posts */}
      <h2 className="text-2xl mb-2">Posts</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-2 mb-4">
        {
          posts.posts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))
        }
      </div>
      {/* Todos */}
      <h2 className="text-2xl mb-2">Todos</h2>
      <ul className="list-disc ml-8 text-sm">
        {
          todos.todos.map(todo => (
            <TodoItem key={todo.id} {...todo} />
          ))
        }
      </ul>
    </div>
  );
};

const loader = async ({ request: { signal }, params: { userId } }) => {
  const user = getUser(userId, { signal });
  const todos = getTodos({ signal, params: { userId } });
  const posts = getPosts({ signal, params: { userId } });

  return { user: await user, todos: await todos, posts: await posts };
};

export const userRoute = {
  element: <User />,
  loader,
};
