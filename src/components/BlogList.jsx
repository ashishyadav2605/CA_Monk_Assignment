import { useBlogs } from "../hooks/useBlogs";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { cn } from "../lib/utils";

export default function BlogList({ onSelect, selectedId }) {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-none shadow-sm h-[140px]">
            <CardHeader className="p-4 pb-2 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
               <Skeleton className="h-4 w-full" />
               <Skeleton className="h-4 w-2/3 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) return <div className="p-4 text-center text-red-500">Error loading blogs</div>;

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <Card 
          key={blog.id} 
          className={cn(
            "cursor-pointer hover:bg-accent/50 transition-colors border-none shadow-sm",
            selectedId === blog.id ? "bg-accent border-l-4 border-l-primary rounded-l-none" : ""
          )}
          onClick={() => onSelect(blog.id)}
        >
          <CardHeader className="p-4 pb-2">
            <div className="flex gap-2 mb-1 flex-wrap">
              {blog.category?.map((cat, i) => (
                <Badge key={i} variant="secondary" className="text-[10px] uppercase font-bold text-muted-foreground bg-muted">
                  {cat}
                </Badge>
              ))}
              <span className="text-[10px] text-muted-foreground ml-auto">
                {new Date(blog.date).toLocaleDateString()}
              </span>
            </div>
            <CardTitle className="text-lg">{blog.title}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 pb-4">
            <CardDescription className="line-clamp-2">
              {blog.description}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
