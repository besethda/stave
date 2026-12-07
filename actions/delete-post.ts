"use server"

import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

const DeletePostAction = async (postId:number) => {

  const user = await getCurrentUser()
  if(!user) return {message: "not logged in"}

  const supabase = await createClient()

  const { data:existingData, error:getError} = await supabase
  .from("posts")
  .select("image, user_id")
  .eq("id", postId)
  .single()

  const { data:deleteData, error } = await supabase
    .from("posts")
    .delete()
    .eq("id", postId)
    .eq("user_id", user.id)
    .select()
  
  if(error) {
    console.log(error)
    return {message: error.message}
  }

  if(deleteData){
    if(existingData?.image){
      const { error: removeError } = await supabase.storage.from("stave-storage").remove([existingData?.image])
      if (error) console.log(error)
    }
  }

  revalidatePath(`/feed`)
  redirect(`/feed`)

}

export default DeletePostAction