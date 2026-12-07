"use server"

import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

const DeleteCommentAction = async (commentId:number, postId:number) => {

  const user = await getCurrentUser()
  if(!user) return {message: "not logged in"}

  const supabase = await createClient()

  const { error } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId)
    .eq("user_id", user.id)
  
  if(error) {
    console.log(error)
    return {message: error.message}
  }

  revalidatePath(`/feed/${postId}`)

}

export default DeleteCommentAction