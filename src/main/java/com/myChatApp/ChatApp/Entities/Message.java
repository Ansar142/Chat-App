package com.myChatApp.ChatApp.Entities;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
public class Message {
    private String sender ;
    private String content ;
    private LocalDateTime timeStamp ;

    public String getSender() {
        return sender;
    }

    public Message setSender(String sender) {
        this.sender = sender;
        return this;
    }

    public String getContent() {
        return content;
    }

    public Message setContent(String content) {
        this.content = content;
        return this;
    }

    public LocalDateTime getTimeStamp() {
        return timeStamp;
    }

    public Message setTimeStamp(LocalDateTime timeStamp) {
        this.timeStamp = timeStamp;
        return this;
    }

    public Message() {
        }
    public Message(String sender, String content, LocalDateTime timeStamp) {
        this.sender = sender;
        this.content = content;
        this.timeStamp = timeStamp;
    }

    public Message(String sender , String content){
        this.sender = sender ;
        this.content = content ;
        this.timeStamp = LocalDateTime.now();
    }


}
