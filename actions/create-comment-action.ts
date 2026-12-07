"use server"

import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import { revalidatePath } from "next/cache"

const CreateCommentAction = async (message:string, postId:number) => {

  console.log(message, "sending to db")

  const user = await getCurrentUser()
  if(!user) return {message: "not logged in"}
  if(message === "") return {message: "no message!"}

  const supabase = await createClient()

  const { data, error } = await supabase
    .from("comments")
    .insert({ text: message, user_id: user.id, post: postId})
  
  if(error) {
    console.log(error)
    return {message: error.message}
  }

  revalidatePath(`/feed/${postId}`)
}

export default CreateCommentAction