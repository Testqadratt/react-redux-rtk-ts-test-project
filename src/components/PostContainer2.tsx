import React, { useEffect } from 'react'
import { postAPI } from '../services/PostService'
import PostItem from './PostItem';
import { IPost } from '../models/IPost';

export const PostContainer2: React.FC = () => {
  const [limit, setLimit] = React.useState(30);
  const { data: posts, isLoading, error, refetch } = postAPI.useFetchAllPostsQuery(limit);
  const [createPost, { error: createError, isLoading: isCreateLoading }] = postAPI.useCreatePostMutation();
  const [deletePost, {}] = postAPI.useDeletePostMutation();
  const [updatePost, {}] = postAPI.useUpdatePostMutation();

  const handleCreate = async () => {
    const title = prompt();
    await createPost({title, body: title} as IPost);
  }

  const handleUpdate = (post: IPost) => {
    updatePost(post);
  }

  const handleRemove = (post: IPost) => {
    deletePost(post);
  }

  useEffect(() => {
    // setTimeout(() => {
    //   setLimit(3)
    // }, 2000)
  }, [])

  return (
    <div>
      <div className='post__list'>
        <button onClick={() => refetch()}>REFETCH</button>
        {isLoading && <h1>LOADING</h1>}
        {error && <h1>ERROR</h1>}
        {posts?.map(post => 
          <PostItem
            key={post.id}
            post={post}
            update={handleUpdate}
            remove={handleRemove}
          />
        )}
      </div>
    </div>
  )
}

export default PostContainer2