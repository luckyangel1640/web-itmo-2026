import React from 'react'
import Article from '../Article/Article'
import CommentForm from '../WriteComment/WriteComment'
import Comment from '../Comment/Comment'

const PostPage = ({post, users, canComment, addComment}) => {
    const comments = post.comments ?? []

    return (
        <div>
            <Article post={post} />

            <h2>Comments</h2>
            {comments.length === 0 ? (
                <p>No comments yet.</p>
            ) : (
                <ul>
                    {comments.map((comment) => {
                        const author = users.find((user) => user.id === comment.userId)

                        return (
                            <Comment
                                key={comment.id}
                                authorName={author?.name ?? 'Unknown author'}
                                text={comment.text}
                            />
                        )
                    })}
                </ul>
            )}
            {canComment ? (
                <CommentForm
                    key={post.id}
                    onAddComment={(text) => addComment(post.id, text)}
                />
            ) : (
                <p>Sign in to comment.</p>
            )}
        </div>
    )
}

export default PostPage