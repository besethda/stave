import { createClient } from "@/lib/supabase/serverClient"
import Comment from "@/app/(main)/feed/[singlePost]/comment"
import Profile from "@/app/components/Profile"
import SingleComment from "./singleComment"
import getCurrentUser from "@/lib/supabase/getUser"

const Comments = async ({postId, postUserId}:{postId: number, postUserId: string }) => {

  const supabase = await createClient()
  const user = await getCurrentUser()
  const { data: comments, error } = await supabase
  .from("comments")
  .select("*, owner:users(username)")
  .eq("post", postId)

  return (
    <div className="w-full">
      {(comments?.length ?? 0) > 0 && <p className="">No comments. Be the first to comment!</p>}
      {comments && (comments?.length ?? 0) > 0 && <div className="">
        {comments.map((e, i)=> <SingleComment key={i} commentData={e} postUserId={postUserId}/>)}
      </div>}
      <div className="w-full mt-2">
        <Comment postId={postId} loggedIn={user ? true : false}>
          <div className="ml-3 mt-4 w-9 h-9">
            <Profile/>
          </div>
        </Comment>
      </div>
    </div>
  )
}
export default Comments