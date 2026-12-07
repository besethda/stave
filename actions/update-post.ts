"use server"

import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import { PostSchema } from "@/lib/schemas"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

const UpdatePostAction = async (form: FormData, postId:number) => {

  const user = await getCurrentUser()
  if(!user) return {message: "not logged in"}

  const parsedData = PostSchema.safeParse({
    title: form.get("title"),
    text: form.get("text"),
  })
  
  if(!parsedData.success) return {message: "Check the post details"}

  const supabase = await createClient()

  const { data:existingData, error:getError} = await supabase
    .from("posts")
    .select("image, user_id")
    .eq("id", postId)
    .single()

  let filePath

  const image = form.get("image")
  if(image instanceof File && image.size > 0) {
    filePath = `${user.id}/${crypto.randomUUID()}.${image.name.split(".").pop()}`
    await supabase.storage.from("stave-storage").upload(filePath, image)
  }

  const { data, error } = await supabase
    .from("posts")
    .update({ ...parsedData.data, image:filePath })
    .eq("id", postId)
    .eq("user_id", user.id)
  
  if(error) {
    console.log(error)
    return {message: error.message}
  }

  if(filePath) existingData?.image && supabase.storage.from("stave-storage").remove([existingData?.image])

  revalidatePath(`/feed/${postId}`)
  redirect(`/feed/${postId}`)

}

export default UpdatePostAction