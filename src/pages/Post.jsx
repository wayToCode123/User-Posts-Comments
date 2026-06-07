import { getComments, getPost, getUser } from '../api/api'
import { Link, useLoaderData } from 'react-router'

const Post = () => {
  const { comments, post, user } = useLoaderData()

  return (
    <div className='flex flex-col gap-3'>
      <h1 className='text-3xl'>{post.title}</h1>
      <span className='text-[18px]'>By: 
        <Link className='underline underline-offset-4 ml-2' to={`/users/${user.id}`}>{user.firstName} {user.lastName}</Link>
      </span>
      <span className='text-sm'>{post.body}</span>
      <h3 className='text-xl'>Comments</h3>
      <div className='text-sm grid grid-cols-repeat(auto-fit,minmax(200px,100%),1fr) gap-2'>
        {
          comments.comments.map((comment) => (
            <div key={crypto.randomUUID()} className='p-2 rounded-md border'>
              <div className='text-gray-600'>{comment.user.username}</div>
              <div>{comment.body}</div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

async function loader ({request: {signal}, params: {postId}}) {
  const post = await getPost(postId, {signal})
  const user = getUser(post.userId, {signal})
  const comments = getComments(postId, {signal})

  return {comments: await comments, post, user: await user}
}

export const postRoute = {
  element: <Post />,
  loader
}