package com.myChatApp.ChatApp.Entities;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Document(collection = "rooms")
public class Room {

    private String id;
    private String roomId;
    private List<Message> messages = new ArrayList<>();

    public String getId() {
        return id;
    }

    public Room setId(String id) {
        this.id = id;
        return this;
    }

    public String getRoomId() {
        return roomId;
    }

    public Room setRoomId(String roomId) {
        this.roomId = roomId;
        return this;
    }

    public List<Message> getMessages() {
        return messages;
    }

    public Room setMessages(List<Message> messages) {
        this.messages = messages;
        return this;
    }
}
