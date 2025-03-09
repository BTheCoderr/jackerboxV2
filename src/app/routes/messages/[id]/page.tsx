export const dynamic = 'force-dynamic';

import { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth/auth-utils";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { ChatInterface } from "@/components/messaging/chat-interface";

export const metadata: Metadata = {
  title: "Messages | Jackerbox",
  description: "Chat with other users on Jackerbox",
};

interface MessageDetailPageProps {
  params: {
    id: string;
  };
  searchParams: {
    equipmentId?: string;
  };
}

export default async function MessageDetailPage({ params, searchParams }: MessageDetailPageProps) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/auth/login?callbackUrl=/routes/messages");
  }

  const otherUserId = params.id;
  const equipmentId = searchParams.equipmentId;
  
  // Get the other user's details
  const otherUser = await db.user.findUnique({
    where: {
      id: otherUserId,
    },
    select: {
      id: true,
      name: true,
      image: true,
    },
  });

  if (!otherUser) {
    redirect("/routes/messages");
  }

  // Get equipment details if equipmentId is provided
  let equipment = null;
  if (equipmentId) {
    equipment = await db.equipment.findUnique({
      where: {
        id: equipmentId,
      },
      select: {
        id: true,
        title: true,
      },
    });
  }

  // Get initial messages
  const messages = await db.message.findMany({
    where: {
      OR: [
        {
          senderId: currentUser.id,
          receiverId: otherUserId,
        },
        {
          senderId: otherUserId,
          receiverId: currentUser.id,
        },
      ],
    },
    orderBy: {
      createdAt: "asc",
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
    take: 50, // Limit to the most recent 50 messages
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <ChatInterface
          currentUserId={currentUser.id}
          otherUserId={otherUser.id}
          otherUserName={otherUser.name || "User"}
          otherUserImage={otherUser.image || "/images/placeholder-avatar.svg"}
          initialMessages={messages}
          equipmentId={equipment?.id}
          equipmentTitle={equipment?.title}
        />
      </div>
    </div>
  );
} 