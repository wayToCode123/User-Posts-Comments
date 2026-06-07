import { useLoaderData } from "react-router";
import { getPosts } from "../api/api";
import PostCard from "../component.jsx/postCard";

const PostList = () => {
  const data = useLoaderData();

  return (
    <div>
      <h1 className="mb-2">Posts</h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-2">
        {data.posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
};

const loader = ({request: {signal}}) => {
  return getPosts({signal})
}

export const postListRoute = {
  element: <PostList />,
  loader,
};
