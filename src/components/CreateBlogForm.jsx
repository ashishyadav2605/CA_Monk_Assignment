import { useState } from "react";
import { useCreateBlog } from "../hooks/useBlogs";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

export default function CreateBlogForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    coverImage: "",
    category: "",
  });
  const createMutation = useCreateBlog();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newBlog = {
      ...formData,
      category: formData.category.split(",").map((c) => c.trim()),
      date: new Date().toISOString(),
    };
    await createMutation.mutateAsync(newBlog);
    setFormData({
      title: "",
      description: "",
      content: "",
      coverImage: "",
      category: "",
    });
    if (onSuccess) onSuccess();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Card className="w-full h-full border-none shadow-none">
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
        <CardDescription>Share your thoughts with the world.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Title</label>
            <Input
              id="title"
              name="title"
              placeholder="Blog Title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Description</label>
            <Input
              id="description"
              name="description"
              placeholder="Short summary"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Categories (comma separated)</label>
            <Input
              id="category"
              name="category"
              placeholder="FINANCE, CAREER"
              value={formData.category}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="coverImage" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Cover Image URL</label>
            <Input
              id="coverImage"
              name="coverImage"
              placeholder="https://..."
              value={formData.coverImage}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="content" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Content</label>
            <Textarea
              id="content"
              name="content"
              placeholder="Write your blog content here..."
              value={formData.content}
              onChange={handleChange}
              required
              className="min-h-[200px]"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? "Creating..." : "Publish Blog"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
