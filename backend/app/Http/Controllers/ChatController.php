<?php

namespace App\Http\Controllers;

use App\Http\Requests\SendMessageRequest;
use App\Models\Conversation;
use App\Services\ChatService;

class ChatController extends Controller
{
    public function start($userId, ChatService $service)
    {
        $conversation = $service->getOrCreateConversation(auth()->id(), $userId);
        return response()->json(['success'=>true,'data'=>$conversation]);
    }

    public function messages(Conversation $chat)
    {
        return response()->json([
            'success'=>true,
            'data'=>$chat->messages()->orderBy('id')->get()
        ]);
    }

    public function send(Conversation $chat, SendMessageRequest $request, ChatService $service)
    {
        return response()->json([
            'success'=>true,
            'data'=>$service->sendMessage($chat, auth()->id(), $request->content)
        ]);
    }
}
