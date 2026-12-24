package com.portfolio.service;

import com.portfolio.dto.request.ContactRequest;
import com.portfolio.dto.request.MessageFlagsRequest;
import com.portfolio.entity.ContactMessage;
import java.util.List;

public interface ContactMessageService {
    ContactMessage createMessage(ContactRequest request);
    List<ContactMessage> getAllMessages();
    ContactMessage markAsRead(Long id);
    ContactMessage updateFlags(Long id, MessageFlagsRequest request);
    long getUnreadCount();
    void deleteMessage(Long id);
}
