import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import ApplaudIcon from "../icons/applaud"

const ApplaudIcons = async ({postId, }:{postId: number}) => {

  const supabase = await createClient()
  const user = await getCurrentUser()
  
  if(!user) return
  
  const { data, error } = await supabase
    .from("likes")
    .select()
    .eq("post", postId)
    .eq("user_id", user?.id)

  return (
    <>
      {data?.length && <ApplaudIcon /> }
    </>
  )
}

export default ApplaudIcons

