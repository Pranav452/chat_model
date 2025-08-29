"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Clock, Zap, Search, Plus, Trash2 } from "lucide-react"
import { createBrowserClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"
import type { Conversation } from "@/types/chat"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"

export function DashboardContent() {
  const [user, setUser] = useState<User | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalConversations: 0,
    totalMessages: 0,
    tokensUsed: 0,
    modelsUsed: new Set<string>(),
  })

  const supabase = createBrowserClient()

  useEffect(() => {
    async function loadDashboardData() {
      try {
        // Get current user
        const {
          data: { user },
        } = await supabase.auth.getUser()
        if (!user) return

        setUser(user)

        // Load conversations
        const { data: conversationsData } = await supabase
          .from("conversations")
          .select(`
            *,
            messages (
              id,
              content,
              role,
              tokens_used,
              created_at
            )
          `)
          .eq("user_id", user.id)
          .order("updated_at", { ascending: false })

        if (conversationsData) {
          setConversations(conversationsData)

          // Calculate stats
          const totalConversations = conversationsData.length
          const totalMessages = conversationsData.reduce((acc, conv) => acc + (conv.messages?.length || 0), 0)
          const tokensUsed = conversationsData.reduce(
            (acc, conv) =>
              acc + (conv.messages?.reduce((msgAcc: number, msg: any) => msgAcc + (msg.tokens_used || 0), 0) || 0),
            0,
          )
          const modelsUsed = new Set(conversationsData.map((conv) => conv.model_provider).filter(Boolean))

          setStats({
            totalConversations,
            totalMessages,
            tokensUsed,
            modelsUsed,
          })
        }
      } catch (error) {
        console.error("Error loading dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [supabase])

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.messages?.some((msg: any) => msg.content.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const deleteConversation = async (conversationId: string) => {
    try {
      await supabase.from("conversations").delete().eq("id", conversationId)

      setConversations((prev) => prev.filter((conv) => conv.id !== conversationId))
    } catch (error) {
      console.error("Error deleting conversation:", error)
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversations</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalConversations}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalMessages}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tokens Used</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tokensUsed.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Models Used</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.modelsUsed.size}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="conversations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="conversations" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <Button asChild>
              <Link href="/chat">
                <Plus className="h-4 w-4 mr-2" />
                New Chat
              </Link>
            </Button>
          </div>

          <div className="grid gap-4">
            {filteredConversations.map((conversation) => (
              <Card key={conversation.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{conversation.name || "Untitled Conversation"}</CardTitle>
                      <CardDescription className="flex items-center space-x-2">
                        <Badge variant="secondary">{conversation.model_provider}</Badge>
                        <span>•</span>
                        <span>{conversation.messages?.length || 0} messages</span>
                        <span>•</span>
                        <span>{formatDistanceToNow(new Date(conversation.updated_at))} ago</span>
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/chat?id=${conversation.id}`}>Continue</Link>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => deleteConversation(conversation.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {conversation.messages && conversation.messages.length > 0 && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">{conversation.messages[0]?.content}</p>
                  </CardContent>
                )}
              </Card>
            ))}

            {filteredConversations.length === 0 && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No conversations found</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    {searchQuery ? "Try adjusting your search terms" : "Start your first conversation with AI"}
                  </p>
                  <Button asChild>
                    <Link href="/chat">
                      <Plus className="h-4 w-4 mr-2" />
                      Start Chatting
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Manage your account settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user?.user_metadata?.avatar_url || "/placeholder.svg"} />
                  <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{user?.user_metadata?.full_name || "User"}</h3>
                  <p className="text-muted-foreground">{user?.email}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input value={user?.email || ""} disabled />
                </div>
                <div>
                  <label className="text-sm font-medium">Member Since</label>
                  <Input value={user?.created_at ? new Date(user.created_at).toLocaleDateString() : ""} disabled />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
