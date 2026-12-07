"use client"

import DeletePostAction from "@/actions/delete-post"
import { Tables } from "@/lib/database.types"

const DeletePost = ({postData}:{postData:Tables<"posts">}) => {

  const deletePost = async (e:React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const answer = await DeletePostAction(postData.id)
  }
  return(
    <button onClick={deletePost} className="cursor-pointer text-lg hover:underline z-10 ml-3">Delete</button>
  )

}

export default DeletePost