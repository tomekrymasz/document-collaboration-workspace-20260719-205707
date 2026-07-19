import Link from "next/link";
import { 
  LayoutDashboard, FileText, Share2, Shield, History, 
  Search, Users, CreditCard, Key, Settings, User, FileImage, FolderHeart, PlusSquare
} from "lucide-react";

export function Sidebar() {
  const navigationItems = [
    { label: "Dashboard", href: "/workspace", icon: LayoutDashboard },
    { label: "Documents", href: "/workspace/documents", icon: FileText },
    { label: "Templates", href: "/workspace/templates", icon: FolderHeart },
    { label: "Create Document", href: "/workspace/documents/new", icon: PlusSquare },
    { label: "Sharing Links", href: "/workspace/share/example-id", icon: Share2 },
    { label: "Access Rights", href: "/workspace/documents/example-id/permissions", icon: Shield },
    { label: "Change Versions", href: "/workspace/documents/example-id/versions", icon: History },
    { label: "Full-text Search", href: "/workspace/search", icon: Search },
    { label: "Workspace Team", href: "/workspace/team", icon: Users },
    { label: "API Tokens", href: "/workspace/api-keys", icon: Key },
    { label: "Billing / Plans", href: "/workspace/billing", icon: CreditCard },
    { label: "Profile Setup", href: "/workspace/profile", icon: User },
    { label: "Admin Reporting", href: "/workspace/admin", icon: Settings },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-200 h-screen flex flex-col justify-between border-r border-slate-800">
      <div className="flex flex-col flex-1 overflow-y-auto py-4 px-3">
        <div className="flex items-center px-3 mb-6">
          <FileImage className="w-8 h-8 text-blue-500 mr-2" />
          <span className="font-bold text-lg text-white">CollabSpace</span>
        </div>
        <nav className="space-y-1">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition"
            >
              <item.icon className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
