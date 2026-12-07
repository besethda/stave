"use client"

import CreateCommentAction from "@/actions/create-comment-action"
import ShareIcon from "@/app/components/icons/share"
import { ReactNode } from "react"
import { redirect } from "next/navigation"

const Comment = ({postId, children, loggedIn}:{postId:number, children:ReactNode, loggedIn:boolean}) => {

  const createComment = async (e:React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if(!loggedIn) redirect("/login")
    const form = new FormData(e.currentTarget)
    const result = await CreateCommentAction(form.get("comment") as string, postId)
  }

  return (
    <form onSubmit={(e)=> createComment(e)} className="border-2 border-text3 rounded-lg flex">
            {children}
          <textarea name="comment" required className="w-full p-2.5 outline-0" placeholder="comment something"></textarea>
          <button className="mr-3 mt-4">
            <ShareIcon />
          </button>
        </form>
  )
}

export default Comment