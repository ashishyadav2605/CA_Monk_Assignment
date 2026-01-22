import { useState } from "react";
import BlogList from "../components/BlogList";
import BlogDetails from "../components/BlogDetails";
import CreateBlogForm from "../components/CreateBlogForm";
import { Button } from "../components/ui/button";
import { PlusCircle, GraduationCap } from "lucide-react";

export default function Home() {
  const [selectedId, setSelectedId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateSuccess = () => {
    setIsCreating(false);
    // Optionally select the new blog or reset
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <GraduationCap className="h-6 w-6" />
            </div>
            <div>
                 <h1 className="text-xl font-bold tracking-tight text-slate-900">CA Monk Blog</h1>
            </div>
          </div>
          
           <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600">Tools</a>
            <a href="#" className="hover:text-indigo-600">Practice</a>
            <a href="#" className="hover:text-indigo-600">Events</a>
            <a href="#" className="hover:text-indigo-600">Job Board</a>
            <Button className="bg-indigo-600 hover:bg-indigo-700">Profile</Button>
           </div>
           
           <div className="md:hidden">
            {/* Mobile menu placeholder */}
             <Button size="sm" variant="outline">Menu</Button>
           </div>
        </div>
        
        <div className="container mx-auto px-4 py-8 text-center border-b bg-white/50 backdrop-blur-sm">
             <h2 className="text-3xl font-extrabold text-slate-900 mb-2">CA Monk Blog</h2>
             <p className="text-slate-500 max-w-2xl mx-auto">Stay updated with the latest trends in finance, accounting, and career growth</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 overflow-hidden h-[calc(100vh-200px)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full">
          {/* Left Panel: Blog List */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Latest Articles</h3>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 text-indigo-600 border-indigo-200 hover:bg-indigo-50"
                onClick={() => {
                   setIsCreating(true); 
                   setSelectedId(null);
                }}
              >
                <PlusCircle className="h-4 w-4" /> New
              </Button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <BlogList 
                selectedId={selectedId} 
                onSelect={(id) => {
                  setSelectedId(id);
                  setIsCreating(false);
                }} 
              />
            </div>
          </div>

          {/* Right Panel: Detail or Create */}
          <div className="md:col-span-8 lg:col-span-9 h-full bg-white rounded-xl border shadow-sm p-6 overflow-hidden">
            {isCreating ? (
              <CreateBlogForm onSuccess={handleCreateSuccess} />
            ) : (
              <BlogDetails blogId={selectedId} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
