"use client"

import DeleteCommentAction from "@/actions/delete-comment"
import { useState } from "react"

const DeleteComment = ({commentId, postId}:{commentId:number, postId:number}) => {

  const [showConfirmation, setShowConfirmation] = useState(false)

  const deleteComment = async () => {
    const result = await DeleteCommentAction(commentId, postId)
  }

  return (
    <div className="pl-3">
      <button onClick={()=>setShowConfirmation(true)} className="cursor-pointer ">Delete</button>
      {showConfirmation && <div className="absolute z-50 top-0 left-0 w-full h-full flex backdrop-blur-xs bg-black/10 justify-center items-center">
        <div className="p-8 bg-white rounded-2xl border-accent border-2">
          <h2 className="">Are you sure?</h2>
          <div className="flex justify-between gap-1 pt-2">
            <button onClick={deleteComment} className="bg-accent rounded-lg px-2 py-1 text-white text-xl w-1/2 cursor-pointer hover:brightness-90 duration-100">Yes</button>
            <button onClick={()=>setShowConfirmation(false)} className="bg-accent rounded-lg px-2 py-1 text-white cursor-pointer text-xl w-1/2 hover:brightness-90 duration-100">no</button>
          </div>
        </div>
      </div>}
    </div>
  )
}

export default DeleteComment