import React, {useRef, useState} from 'react'

const WriteComment = ({onAddComment}) => {

    const textInputRef = useRef(null)
    const [error, setError] = useState('')
    const [text, setText] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const commentText = text.trim()
        if (commentText.length === 0) {
            setError('Comment cannot be empty')
            return
        }
        onAddComment(commentText)
        setText('')
        setError('')
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="comment-text">Your comment</label>
            </div>
            <textarea
                value={text}
                onChange={(event) => {
                    setText(event.target.value)
                    setError('')
                }}
            />
            {error && <div>{error}</div>}
            <div>
                <button type="submit">Add comment</button>
            </div>
        </form>
    )
}

export default WriteComment