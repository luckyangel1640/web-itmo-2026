import React from 'react'

const Comment = ({authorName, text}) => {
    return (
        <li>
            <strong>{authorName}</strong>
            <p className="multiline-text">{text}</p>
        </li>
    )
}

export default Comment