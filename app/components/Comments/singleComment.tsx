import { Tables } from "@/lib/database.types"
import Profile from "../Profile"
import getCurrentUser from "@/lib/supabase/getUser"
import DeleteComment from "./deleteComment"

const SingleComment = async ({commentData, postUserId}:{commentData:Tables<"comments"> & {owner: { username: string }}, postUserId:string}) => {

  const user = await getCurrentUser()

  const canDelete:boolean = user?.id === commentData.user_id || user?.id === postUserId

  return (
    <div className="flex p-3 border-b border-black/10">
      <div className="relative w-8 h-8 mr-4">
        <Profile username={commentData.owner.username}/>
      </div>
      <div className="flex justify-between w-full">
        <div className="">{commentData.text}</div>
        {user && canDelete && <DeleteComment commentId={commentData.id} postId={commentData.post}/>}
      </div>
    </div>
  )
}

export default SingleComment