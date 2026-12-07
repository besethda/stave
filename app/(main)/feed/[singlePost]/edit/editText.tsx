"use client"

import UpdatePostAction from "@/actions/update-post"
import Image from "next/image"

const EditText = ({text, title, username, postId, image}:{text:string, title:string, username:string, postId:number, image?:string}) => {

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const result = await UpdatePostAction(form, postId)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col py-2">
      <input name="title" type="text" defaultValue={title ? title : ""} className="focus:outline-none border-b-accent border-b-2 p-1 w-full"/>
      <textarea name="text" className="w-full" defaultValue={text ? text : ""}></textarea>
      {image && <div className="relative w-full h-50">
        <Image src={image} alt={title} fill className="object-contain"/>
      </div>}
      <div className="w-full flex justify-center p-2 border mb-3 bg-white border-accent rounded-2xl mt-4">
        <input className="w-full min-w-0" type="file" name="image" accept="image/*" placeholder="add/replace image"/>
      </div>
      <button className="px-4 mb-8 w-full md:w-108 cursor-pointer py-2 mt-2 text-secondary rounded-xl bg-accent hover:bg-hover active:bg-pressed font-600 text-xl font-medium">Update</button>
    </form>
  )
}

export default EditText