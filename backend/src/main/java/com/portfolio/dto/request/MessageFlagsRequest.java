package com.portfolio.dto.request;

import lombok.*;

/** Inbox state for one message. Fields left out stay as they are. */
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class MessageFlagsRequest {
    private Boolean read;
    private Boolean starred;
    private Boolean archived;
}
