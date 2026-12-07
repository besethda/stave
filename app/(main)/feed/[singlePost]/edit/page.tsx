import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import { redirect } from "next/navigation"
import EditText from "./editText"

const EditPage = async ({params}:{params:Promise<{singlePost : string}>})=> {

  const { singlePost } = await params
  const supabase = await createClient()
  const user = await getCurrentUser()
  if(!user) redirect("/login")

  const { data: postData, error } = await supabase
  .from("posts")
  .select("*, author:users!posts_user_fkey(username), song_data:songs!posts_song_fkey(*)")
  .eq("id", Number(singlePost))
  .single()

  if(user?.user_metadata.username !== postData?.author?.username) redirect(`/feed/${singlePost}`)

  const imageUrl = postData?.image ? supabase.storage.from("stave-storage").getPublicUrl(postData?.image ?? "") : ""

  return (
    <div className="h-full w-full flex justify-center">
      <div className="mt-8 md:mt-30 mx-3 md:mx-0 w-full min-w-0 md:w-fit h-fit px-3 border-accent border-2 pt-5 rounded-2xl">
        <h3 className="text-xl">Edit the text for your post:</h3>
        {postData && <EditText title={postData?.title ?? ""} 
        text={postData?.text ?? ""} 
        username={postData?.author.username}
        image={imageUrl ? imageUrl.data.publicUrl : "" }
        postId={postData?.id}
        />}
      </div>
    </div>
  )
}

export default EditPage