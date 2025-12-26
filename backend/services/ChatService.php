<?php

namespace App\Services;

use App\Models\Conversation;
use App\Models\Message;

class ChatService
{
    public function getOrCreateConversation($userId, $otherUserId)
    {
        $conversation = Conversation::whereHas('members', fn($q)=>$q->where('user_id',$userId))
            ->whereHas('members', fn($q)=>$q->where('user_id',$otherUserId))
            ->first();

        if ($conversation) return $conversation;

        $conversation = Conversation::create();
        $conversation->members()->createMany([
            ['user_id'=>$userId],
            ['user_id'=>$otherUserId],
        ]);

        return $conversation;
    }

    public function sendMessage($conversation, $userId, $content)
    {
        return $conversation->messages()->create([
            'sender_id'=>$userId,
            'content'=>$content
        ]);
    }
}
