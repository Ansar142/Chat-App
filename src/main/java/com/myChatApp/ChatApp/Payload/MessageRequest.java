package com.myChatApp.ChatApp.Payload;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class MessageRequest {

    private String content;
    private String sender;
    private String roomId;

    public String getContent() {
        return content;
    }

    public MessageRequest(String content, String sender, String roomId) {
        this.content = content;
        this.sender = sender;
        this.roomId = roomId;
    }

    public MessageRequest setContent(String content) {
        this.content = content;
        return this;
    }

    public String getSender() {
        return sender;
    }

    public MessageRequest setSender(String sender) {
        this.sender = sender;
        return this;
    }

    public String getRoomId() {
        return roomId;
    }

    public MessageRequest setRoomId(String roomId) {
        this.roomId = roomId;
        return this;
    }
}