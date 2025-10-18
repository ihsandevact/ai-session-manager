"use client";

import { useSessions } from "@/domains/session/hooks/use-session";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { Button } from "../ui/button";
import { useMutation } from "@tanstack/react-query";
import { createSession } from "@/domains/session/api/session.api";
import { MessageCircleQuestion, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";

export function AppSidebar() {
  const { data: sessions, refetch } = useSessions();
  const pathname = usePathname();
  const router = useRouter();

  const createMutation = useMutation({
    mutationFn: () => createSession("New Session"),
    onSuccess: (data) => {
      refetch();
      router.push(`/session/${data?.id}`);
    },
  });

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <div className="flex min-h-28 items-center flex-col justify-center">
            <MessageCircleQuestion className="h-8 w-8 text-gray-500" />
            <SidebarGroupLabel className="text-lg font-semibold text-gray-500 flex items-center">
              AI Session Manager
            </SidebarGroupLabel>
          </div>
          <div className="w-full mb-5">
            <Button
              className="w-full cursor-pointer"
              onClick={() => createMutation.mutate()}
            >
              <Plus className="h-4 w-4" />
              New Session
            </Button>
          </div>
          <SidebarGroupContent>
            <SidebarMenu>
              {sessions?.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn("bg-sidebar", {
                      "bg-sidebar-accent": pathname === `/session/${item.id}`,
                    })}
                  >
                    <Link href={`/session/${item.id}`}>
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
