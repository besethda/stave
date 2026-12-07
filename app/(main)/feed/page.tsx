import Post from "./post"
import { createClient } from "@/lib/supabase/serverClient"

const Feed = async ({searchParams}:{searchParams:Promise<{ q?: string | string[] }>}) => {

  const { q } = await searchParams
  const term = (Array.isArray(q) ? q[0] : q ?? "").trim()

  const supabase = await createClient()
  let query = supabase
  .from("posts").select("*, author:users!posts_user_fkey(username)")

  if(term) {
    query = query.textSearch("title", term, { type: "websearch" })
  }

  const { data:posts, error } = await query
  console.log("error:", error)
  
  return (
    <div className="flex flex-col items-center px-3">
      {posts?.map((e, i)=> <Post key={`post${i}`} postData={e}/>)}
    </div>
  )
}

export default Feed