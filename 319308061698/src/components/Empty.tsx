import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Empty component
export function Empty() {
  return (
    <div className={cn("flex h-full items-center justify-center py-16")} onClick={() => toast('即将上线')}>
      <div className="text-center">
        <i className="fa-solid fa-film text-5xl mb-4 text-[#D4AF37] opacity-50"></i>
        <p className="text-xl text-gray-400">内容即将上线</p>
      </div>
    </div>
  );
}