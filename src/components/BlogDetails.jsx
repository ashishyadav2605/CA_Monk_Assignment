import { useBlog } from "../hooks/useBlogs";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Share2 } from "lucide-react";

export default function BlogDetails({ blogId }) {
  const { data: blog, isLoading, error } = useBlog(blogId);

  if (!blogId) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
        <p>Select a blog to view details</p>
      </div>
    );
  }

  if (isLoading) {
    return (
       <div className="p-8 space-y-6 max-w-3xl mx-auto">
         <Skeleton className="w-full h-[300px] rounded-lg" />
         <div className="space-y-4">
           <Skeleton className="h-4 w-1/3" />
           <Skeleton className="h-12 w-3/4" />
           <Skeleton className="h-4 w-1/4" />
         </div>
         <div className="space-y-2 pt-6">
           <Skeleton className="h-4 w-full" />
           <Skeleton className="h-4 w-full" />
           <Skeleton className="h-4 w-full" />
           <Skeleton className="h-4 w-2/3" />
         </div>
       </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500">Error loading details</div>;

  return (
    <div className="h-full overflow-y-auto pr-2 custom-scrollbar">
      <div className="space-y-6 max-w-3xl mx-auto pb-10">
        {blog.coverImage && (
          <div className="relative w-full h-[300px] rounded-lg overflow-hidden shadow-sm">
            <img 
              src={blog.coverImage} 
              alt={blog.title} 
              className="w-full h-full object-cover" 
            />
          </div>
        )}
        
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-indigo-700 uppercase font-bold tracking-wider">
           {blog.category?.map((cat, index) => (
             <span key={index} className={index > 0 ? "border-l border-gray-300 pl-2 ml-1" : ""}>{cat}</span>
           ))}
           <span className="ml-auto text-xs text-gray-500 font-normal normal-case">{new Date(blog.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 lg:text-5xl">
            {blog.title}
          </h1>

          <div className="flex gap-4 my-6">
            <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-6">
              <Share2 className="h-4 w-4" /> Share Article
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-0 bg-gray-50 rounded-lg border divide-x">
            <div className="p-4 text-center">
              <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider mb-1">Category</p>
              <p className="font-bold text-gray-800 text-sm">{blog.category?.[0] || "General"}</p>
            </div>
             <div className="p-4 text-center">
              <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider mb-1">Read Time</p>
              <p className="font-bold text-gray-800 text-sm">5 Mins</p>
            </div>
             <div className="p-4 text-center">
              <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider mb-1">Date</p>
              <p className="font-bold text-gray-800 text-sm">{new Date(blog.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none pt-6 text-gray-600 leading-7">
            {blog.content}
          </div>
          
           <div className="mt-8 p-6 bg-indigo-50 rounded-lg border border-indigo-100 italic text-indigo-900">
            "The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one."
          </div>
          
          <div className="mt-8">
             <h3 className="text-xl font-bold mb-2">Preparing for the Shift</h3>
             <p className="text-gray-600">To stay relevant, CAs must upskill. Understanding Python for data analysis, mastering visualization tools like PowerBI, and getting comfortable with AI-driven ERP systems are now essential skills. The traditional syllabus provides the foundation, but continuous learning builds the career.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
