import Comments from "@/app/components/Comments"
import SongListing from "@/app/components/SongListing"
import getCurrentUser from "@/lib/supabase/getUser"
import { createClient } from "@/lib/supabase/serverClient"
import Image from "next/image"
import Link from "next/link"

const SinglePost = async ({params}:{params:Promise<{singlePost : string}>}) => {

  const user = await getCurrentUser()
  const { singlePost } = await params
  const supabase = await createClient()
  const { data: postData, error } = await supabase
  .from("posts")
  .select("*, author:users!posts_user_fkey(username), song_data:songs!posts_song_fkey(*)")
  .eq("id", Number(singlePost))
  .single()

  const editingAllowed = postData?.user_id === user?.id
  const imageUrl = supabase.storage.from("stave-storage").getPublicUrl(postData?.image ?? "")

  return (
    <div className="h-full w-full flex justify-center">
      <div className="max-w-7xl p-5 pt-8 w-full h-full">
        <div className="min-w-8/10">
        <div className="flex justify-between">
          <h3 className="text-lg">{postData?.author.username}</h3>
          {editingAllowed && <Link href={`/feed/${postData?.id}/edit`} className="">Edit</Link>}
        </div>
          <h1 className="text-3xl md:text-5xl">{postData?.title}</h1>
          {postData?.image && <div className="w-full h-50 py-8 relative">
            <Image src={imageUrl.data.publicUrl} fill className="object-contain" alt={postData.title}/>
          </div>}
          <p className="py-4">{postData?.text}</p>
          <div className="flex justify-center">
            {postData?.song_data && <SongListing user={postData?.author?.username ? postData?.author?.username : null} songData={postData?.song_data}/>}
          </div>
          <div className="w-full">
            {postData && <Comments postId={postData?.id} postUserId={postData.user_id}/>}
          </div>
        </div>
      </div>
    </div>

  )
}

export default SinglePost